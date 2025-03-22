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
import { Product } from '../../../catalogs/products/product.entity';
import { Bundle } from '../../../catalogs/bundles/bundle.entity';
import { Series } from '../../../catalogs/series/series.entity';
import { PinoLoggerService } from '../../../common/modules/logger/pino-logger.service';

@Injectable()
export class CartsService {
  constructor(
    @InjectRepository(Cart) private readonly cartRepo: Repository<Cart>,
    @InjectRepository(CartItem) private readonly itemRepo: Repository<CartItem>,
    private readonly productsService: ProductsService,
    private readonly seriesService: SeriesService,
    private readonly bundlesService: BundlesService,
    private readonly logger: PinoLoggerService,
  ) {}

  /**
   * Get or create a cart for the user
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
            console.log('item.referenceId', item.referenceId);
            detail = await this.productsService.findOneById(item.referenceId);
            break;
          case ECartItemType.SERIES:
            detail = await this.seriesService.findOneById(item.referenceId);
            break;
          case ECartItemType.BUNDLE:
            detail = await this.bundlesService.findOneById(item.referenceId);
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
   * Add a validated item (product, series, or bundle) to the user's cart
   */
  async addItem(userId: string, dto: AddCartItemDto): Promise<Cart> {
    const cart = await this.getCart(userId);

    const { itemType, itemId, quantity } = dto;

    let unitPrice: number = 0;
    let entityId: string;

    // Validate item and get unit price + ID

    switch (itemType) {
      case ECartItemType.PRODUCT: {
        const product = await this.productsService.findOneById(itemId);
        unitPrice = product.price;
        entityId = product.id;
        break;
      }
      case ECartItemType.SERIES: {
        const series = await this.seriesService.findOneById(itemId);

        if (series.products) {
          unitPrice = series.products.reduce(
            (prevTotal, prod) => prevTotal + prod.price,
            0,
          );
        }

        entityId = series.id;
        break;
      }
      case ECartItemType.BUNDLE: {
        const bundle = await this.bundlesService.findOneById(itemId);
        if (bundle.products) {
          unitPrice = bundle.products.reduce(
            (prevTotal, prod) => prevTotal + prod.price,
            0,
          );
        }
        entityId = bundle.id;
        break;
      }
      default:
        throw new NotFoundException('Invalid cart item type');
    }

    // Check if item already exists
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
   * Remove a single cart item by ID
   */
  async removeItem(userId: string, itemId: string): Promise<Cart> {
    const cart = await this.getCart(userId);
    const item = cart.items.find((i) => i.id === itemId);
    if (item) await this.itemRepo.remove(item);
    return this.getCart(userId);
  }

  async updateItemQuantity(
    userId: string,
    itemId: string,
    quantity: number,
  ): Promise<Cart> {
    // Check invalid quantity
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

    return this.getCart(userId); // Return updated cart
  }

  /**
   * Clear the user's entire cart
   */
  async clearCart(userId: string): Promise<void> {
    const cart = await this.getCart(userId);
    cart.items = [];
    await this.cartRepo.save(cart);
  }

  /**
   * TODO: Apply a promotion/voucher/coupon code
   */
  async applyPromotionCode() {}

  /**
   * TODO: Remove an existing promotion code
   */
  async removePromotionCode() {}
}
