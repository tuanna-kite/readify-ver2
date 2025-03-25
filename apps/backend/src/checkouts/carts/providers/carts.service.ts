import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from '../cart.entity';
import { CartItem } from '../card-item.entity';
import { AddCartItemDto } from '../dto/add-cart-item.dto';
import { ECartItemType } from '../enums/cart-item.type.enum';
import { ProductsService } from '../../../catalogs/products/providers/products.service';
import { SeriesService } from '../../../catalogs/series/providers/series.service';
import { BundlesService } from '../../../catalogs/bundles/providers/bundles.service';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Bundle } from '../../../catalogs/bundles/entites/bundle.entity';
import { Series } from '../../../catalogs/series/entities/series.entity';

@Injectable()
export class CartsService {
  constructor(
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private readonly itemRepo: Repository<CartItem>,
    private readonly productsService: ProductsService,
    private readonly seriesService: SeriesService,
    private readonly bundlesService: BundlesService,
  ) {}

  /**
   * Retrieves the cart for the user. If no cart exists, creates a new one.
   * It also enriches cart items with detailed data depending on their item type.
   *
   * @param userId - The ID of the user
   * @returns A cart with populated item detail (product, series, or bundle)
   */
  async getCart(
    userId: string,
  ): Promise<Cart & { detail?: Product | Series | Bundle | null }> {
    const cart = await this.cartRepo.findOne({
      where: { user: { id: userId } },
      relations: ['items'],
    });

    if (!cart) {
      const newCart = this.cartRepo.create({ user: { id: userId }, items: [] });
      return this.cartRepo.save(newCart);
    }

    const itemDetails = await Promise.all(
      cart.items.map(async (item) => {
        let detail: Product | Series | Bundle | null = null;

        switch (item.itemType) {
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
      }),
    );

    return {
      ...cart,
      items: itemDetails,
    };
  }

  /**
   * Adds an item (product, series, or bundle) to the user's cart.
   * If item already exists, updates its quantity instead.
   *
   * @param userId - The ID of the user
   * @param dto - Data for the item to add (type, id, quantity)
   * @returns The updated cart
   */
  async addItem(userId: string, dto: AddCartItemDto): Promise<Cart> {
    const cart = await this.getCart(userId);
    const { itemType, itemId, quantity } = dto;

    let unitPrice = 0;
    let entityId: string;

    // Validate and calculate price
    switch (itemType) {
      case ECartItemType.PRODUCT: {
        const product = await this.productsService.findById(itemId);
        unitPrice = product.price;
        entityId = product.id;
        break;
      }
      case ECartItemType.SERIES: {
        const series = await this.seriesService.findById(itemId);
        unitPrice = series.products?.reduce((sum, p) => sum + p.price, 0) || 0;
        entityId = series.id;
        break;
      }
      case ECartItemType.BUNDLE: {
        const bundle = await this.bundlesService.findById(itemId);
        unitPrice = bundle.products?.reduce((sum, p) => sum + p.price, 0) || 0;
        entityId = bundle.id;
        break;
      }
      default:
        throw new NotFoundException('Invalid cart item type');
    }

    const existingItem = cart.items.find(
      (item) => item.itemType === itemType && item.referenceId === entityId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
      await this.itemRepo.save(existingItem);
    } else {
      const newItem = this.itemRepo.create({
        cart,
        itemType,
        referenceId: entityId,
        quantity,
        unitPrice,
      });
      await this.itemRepo.save(newItem);
    }

    return this.getCart(userId);
  }

  /**
   * Removes a specific item from the user's cart.
   *
   * @param userId - The ID of the user
   * @param itemId - The ID of the cart item to remove
   * @returns The updated cart
   */
  async removeItem(userId: string, itemId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    const item = cart.items.find((i) => i.id === itemId);
    if (item) await this.itemRepo.remove(item);
    return this.getCart(userId);
  }

  /**
   * Updates the quantity of a specific item in the cart.
   * If quantity is 0, the item is removed instead.
   *
   * @param userId - The ID of the user
   * @param itemId - The ID of the cart item
   * @param quantity - The new quantity to set
   * @returns The updated cart
   *
   * @throws BadRequestException if quantity is negative
   * @throws NotFoundException if item not found
   */
  async updateItemQuantity(
    userId: string,
    itemId: string,
    quantity: number,
  ): Promise<Cart> {
    if (quantity < 0) {
      throw new BadRequestException('Quantity must be at least 0');
    }

    const cart = await this.getCart(userId);
    const item = cart.items.find((i) => i.id === itemId);

    if (!item) {
      throw new NotFoundException('Item not found in cart');
    }

    if (item.quantity > 0 && quantity === 0) {
      return this.removeItem(userId, itemId);
    }

    item.quantity = quantity;
    await this.itemRepo.save(item);

    return this.getCart(userId);
  }

  /**
   * Removes all items from the user's cart.
   *
   * @param userId - The ID of the user
   */
  async clearCart(userId: string): Promise<void> {
    const cart = await this.getCart(userId);
    cart.items = [];
    await this.cartRepo.save(cart);
  }

  /**
   * TODO: Apply a coupon/voucher/discount code to the cart.
   */
  async applyPromotionCode() {
    // to implement
  }

  /**
   * TODO: Remove any applied coupon/voucher/discount from the cart.
   */
  async removePromotionCode() {
    // to implement
  }
}
