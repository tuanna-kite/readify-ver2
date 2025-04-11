import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../entities/cart.entity';
import { CartItem } from '../entities/card-item.entity';
import { AddCartItemDto } from '../dto/add-cart-item.dto';
import { ECartItemType } from '../enums/cart-item.type.enum';
import { ProductsService } from '../../../catalogs/products/providers/products.service';
import { SeriesService } from '../../../catalogs/series/providers/series.service';
import { BundlesService } from '../../../catalogs/bundles/providers/bundles.service';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Bundle } from '../../../catalogs/bundles/entities/bundle.entity';
import { Series } from '../../../catalogs/series/entities/series.entity';
import { CartRepository } from '../repositories/cart.repository';
import { UpdateCartItemDto } from '../dto/update-cart-item.dto';
import { CartPromotion } from '../entities/cart-promotion.entity';
import { PromotionsService } from '../../../promotions/services/promotions.service';
import { ApplyPromotionDto } from '../../../promotions/dto/apply-promotion.dto';
import { CartApplyPromotionDto } from '../dto/cart-apply-promotion.dto';

@Injectable()
export class CartsService {
  constructor(
    private readonly cartRepository: CartRepository,
    @InjectRepository(CartItem)
    private readonly cartItemRepository: Repository<CartItem>,
    @InjectRepository(CartPromotion)
    private readonly cartPromotionRepository: Repository<CartPromotion>,
    private readonly productsService: ProductsService,
    private readonly seriesService: SeriesService,
    private readonly bundlesService: BundlesService,
    private readonly promotionsService: PromotionsService,
  ) {}

  async getOrCreateCart(
    userId?: string,
    sessionId?: string,
  ): Promise<Cart & { detail?: Product | Series | Bundle | null }> {
    if (!userId && !sessionId) {
      throw new BadRequestException(
        'Either userId or sessionId must be provided',
      );
    }

    let cart = await this.cartRepository.findActiveCart(userId);

    if (!cart) {
      cart = new Cart();
      if (userId) {
        cart.userId = userId;
      } else {
        cart.sessionId = sessionId;
      }
      cart.items = [];
      cart.appliedPromotions = [];
      cart = await this.cartRepository.createOne(cart);
    }

    return cart;
  }

  async getCart(userId?: string, sessionId?: string): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);

    if (cart.items && cart.items.length > 0) {
      cart.items = await Promise.all(
        cart.items.map(async (item) => {
          return await this.cartItemResolve(item);
        }),
      );
    }
    return cart;
  }

  /**
   * Add an item to the cart
   */
  async addItem(
    dto: AddCartItemDto,
    userId?: string,
    sessionId?: string,
  ): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);
    const { type, referenceId, quantity } = dto;

    let unitPrice = 0;
    let entityId: string;

    // Validate and calculate price
    switch (type) {
      case ECartItemType.PRODUCT: {
        const product = await this.productsService.findById(referenceId);
        unitPrice = product.price;
        entityId = product.id;
        break;
      }
      case ECartItemType.SERIES: {
        const series = await this.seriesService.findById(referenceId);
        unitPrice = (series.products ?? []).reduce(
          (sum, p) => sum + p.price,
          0,
        );
        entityId = series.id;
        break;
      }
      case ECartItemType.BUNDLE: {
        const bundle = await this.bundlesService.findById(referenceId);
        unitPrice =
          (bundle.products ?? []).reduce((sum, p) => sum + p.price, 0) || 0;
        entityId = bundle.id;
        break;
      }
      default:
        throw new NotFoundException('Invalid cart item type');
    }

    const existingItem = cart.items.find(
      (item) => item.type === type && item.referenceId === entityId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      await this.cartItemRepository.save(existingItem);
    } else {
      // Create new item
      const newItem = new CartItem();
      newItem.cart = cart;
      newItem.cartId = cart.id;
      newItem.type = type;
      newItem.referenceId = entityId;
      newItem.quantity = quantity;
      newItem.unitPrice = unitPrice;
      await this.cartItemRepository.save(newItem);
    }

    // Recalculate cart totals
    await this.cartRepository.recalculateCartTotals(cart.id);

    // Reapply promotions if any
    if (cart.appliedPromotions && cart.appliedPromotions.length > 0) {
      await this.recalculatePromotions(cart.id);
    }

    return this.getCart(userId, sessionId);
  }

  /**
   * Removes a specific item from the user's cart.
   */
  async removeItem(
    itemId: string,
    userId?: string,
    sessionId?: string,
  ): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);

    const item = cart.items.find((i) => i.id === itemId);
    if (!item) {
      throw new NotFoundException('Cart item not found');
    }

    await this.cartItemRepository.remove(item);

    // Recalculate cart totals
    await this.cartRepository.recalculateCartTotals(cart.id);

    // Reapply promotions if any
    if (cart.appliedPromotions && cart.appliedPromotions.length > 0) {
      await this.recalculatePromotions(cart.id);
    }

    return this.getCart(userId, sessionId);
  }

  /**
   * Update cart item quantity
   */
  async updateItemQuantity(
    itemId: string,
    updateDto: UpdateCartItemDto,
    userId?: string,
    sessionId?: string,
  ): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);
    const item = cart.items.find((i) => i.id === itemId);

    if (!item) {
      throw new NotFoundException('Item not found in cart');
    }

    if (updateDto.quantity <= 0) {
      // Remove item if quantity is 0 or negative
      return this.removeItem(itemId, userId, sessionId);
    }

    item.quantity = updateDto.quantity;
    await this.cartItemRepository.save(item);

    // Recalculate cart totals
    await this.cartRepository.recalculateCartTotals(cart.id);

    // Reapply promotions if any
    if (cart.appliedPromotions && cart.appliedPromotions.length > 0) {
      await this.recalculatePromotions(cart.id);
    }

    return this.getCart(userId);
  }

  /**
   * Removes all items from the user's cart.
   */
  async clearCart(userId?: string, sessionId?: string): Promise<void> {
    const cart = await this.getOrCreateCart(userId, sessionId);

    // Delete all items
    if (cart.items.length > 0) {
      await this.cartItemRepository.remove(cart.items);
    }

    // Remove all promotions
    if (cart.appliedPromotions && cart.appliedPromotions.length > 0) {
      await this.cartPromotionRepository.remove(cart.appliedPromotions);
    }

    // Reset totals
    cart.subtotal = 0;
    cart.discountAmount = 0;
    cart.totalAmount = 0;

    await this.cartRepository.update(cart.id, cart);
  }

  /**
   * Apply a promotion code to the cart
   */
  async applyPromotion(
    applyPromotionDto: CartApplyPromotionDto,
    userId?: string,
    sessionId?: string,
  ): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);

    if (cart.items.length === 0) {
      throw new BadRequestException('Cannot apply promotion to an empty cart');
    }

    // Validate promotion code
    const promotion = await this.promotionsService.findByCode(
      applyPromotionDto.code,
    );

    // Check if promotion is already applied
    const alreadyApplied = cart.appliedPromotions.some(
      (p) => p.promotionId === promotion.id,
    );

    if (alreadyApplied) {
      throw new BadRequestException(
        'This promotion is already applied to the cart',
      );
    }

    // Apply promotion and calculate discount
    const result = await this.promotionsService.applyPromotion({
      code: promotion.code,
      userId: userId,
      items: cart.items.map((item) => item.id),
    });

    // Create cart promotion record
    const cartPromotion = new CartPromotion();
    cartPromotion.cart = cart;
    cartPromotion.cartId = cart.id;
    cartPromotion.promotion = promotion;
    cartPromotion.promotionId = promotion.id;
    cartPromotion.discountAmount = result.discount;

    await this.cartPromotionRepository.save(cartPromotion);

    // Update cart discount and total
    cart.discountAmount += result.discount;
    cart.totalAmount =
      cart.subtotal -
      cart.discountAmount +
      cart.taxAmount +
      cart.shippingAmount;

    await this.cartRepository.update(cart.id, cart);

    return this.getCart(userId, sessionId);
  }

  /**
   * Merge anonymous cart with user cart upon login
   */
  async mergeCart(sessionId: string, userId: string): Promise<Cart> {
    const mergedCart = await this.cartRepository.mergeAnonymousCartWithUserCart(
      sessionId,
      userId,
    );

    if (!mergedCart) {
      return this.getOrCreateCart(userId);
    }

    return mergedCart;
  }

  /**
   * Remove a promotion from the cart
   */
  async removePromotion(
    promotionId: string,
    userId?: string,
    sessionId?: string,
  ): Promise<Cart> {
    const cart = await this.getOrCreateCart(userId, sessionId);

    const appliedPromotion = cart.appliedPromotions.find(
      (p) => p.promotionId === promotionId,
    );

    if (!appliedPromotion) {
      throw new NotFoundException('Promotion not applied to this cart');
    }

    // Update cart discount and total
    cart.discountAmount -= appliedPromotion.discountAmount;
    cart.totalAmount =
      cart.subtotal -
      cart.discountAmount +
      cart.taxAmount +
      cart.shippingAmount;

    // Remove the promotion
    await this.cartPromotionRepository.remove(appliedPromotion);

    await this.cartRepository.update(cart.id, cart);

    return this.getCart(userId, sessionId);
  }

  private async cartItemResolve(
    item: CartItem,
  ): Promise<CartItem & { detail: Product | Series | Bundle | null }> {
    let detail: Product | Series | Bundle | null = null;

    switch (item.type) {
      case ECartItemType.PRODUCT:
        detail = await this.productsService.findById(item.referenceId);
        break;
      case ECartItemType.SERIES:
        detail = await this.seriesService.findById(item.referenceId);
        break;
      case ECartItemType.BUNDLE:
        detail = await this.bundlesService.findById(item.referenceId);
        break;
    }

    return {
      ...item,
      detail,
    };
  }

  /**
   * Recalculate all applied promotions
   */
  private async recalculatePromotions(cartId: string): Promise<void> {
    const cart = await this.cartRepository.findById(cartId, {
      relations: ['items', 'appliedPromotions', 'appliedPromotions.promotion'],
    });

    if (
      !cart ||
      !cart.appliedPromotions ||
      cart.appliedPromotions.length === 0
    ) {
      return;
    }

    // Reset discount amount
    cart.discountAmount = 0;

    // Recalculate each promotion
    for (const appliedPromotion of cart.appliedPromotions) {
      const result = await this.promotionsService.applyPromotion({
        code: appliedPromotion.promotion.code,
        userId: cart.userId,
        items: cart.items.map((item) => item.id),
      });

      appliedPromotion.discountAmount = result.discount;
      await this.cartPromotionRepository.save(appliedPromotion);

      cart.discountAmount += result.discount;
    }

    // Update total
    cart.totalAmount =
      cart.subtotal -
      cart.discountAmount +
      cart.taxAmount +
      cart.shippingAmount;

    await this.cartRepository.update(cart.id, cart);
  }
}
