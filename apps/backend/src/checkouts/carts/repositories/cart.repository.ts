import { Injectable } from '@nestjs/common';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { Cart } from '../entities/cart.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import {
  DataSource,
  FindOneOptions,
  FindOptionsWhere,
  Repository,
} from 'typeorm';
import { CartItem } from '../entities/card-item.entity';

@Injectable()
export class CartRepository extends BaseRepository<Cart> {
  constructor(
    @InjectRepository(Cart)
    repository: Repository<Cart>,
    paginationService: PaginationService,
    private readonly dataSource: DataSource,
  ) {
    super(repository, paginationService, 'Cart');
  }

  async findByUser(
    userId: string,
    options?: FindOneOptions<Cart>,
  ): Promise<Cart | null> {
    return this.repository.findOne({
      ...options,
      where: {
        ...options?.where,
        userId,
        isCheckoutStarted: false,
      },
    });
  }

  async findBySession(
    sessionId: string,
    options?: FindOneOptions<Cart>,
  ): Promise<Cart | null> {
    return this.repository.findOne({
      ...options,
      where: {
        ...options?.where,
        sessionId,
        isCheckoutStarted: false,
      },
    });
  }

  async findActiveCart(
    userId?: string,
    sessionId?: string,
    options?: FindOneOptions<Cart>,
  ): Promise<Cart | null> {
    if (!userId && !sessionId) {
      return null;
    }

    const whereCondition: FindOptionsWhere<Cart> = { isCheckoutStarted: false };

    if (userId) {
      whereCondition.userId = userId;
    } else if (sessionId) {
      whereCondition.sessionId = sessionId;
    }

    return this.repository.findOne({
      ...options,
      where: {
        ...options?.where,
        ...whereCondition,
      },
    });
  }

  private getRelations(): string[] {
    return ['items', 'appliedPromotions', 'appliedPromotions.promotion'];
  }

  async mergeAnonymousCartWithUserCart(
    sessionId: string,
    userId: string,
  ): Promise<Cart | null> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const sessionCart = await queryRunner.manager.findOne(Cart, {
        where: { sessionId, isCheckoutStarted: false },
        relations: this.getRelations(),
      });

      if (!sessionCart) {
        await queryRunner.rollbackTransaction();
        return null;
      }

      let userCart = await queryRunner.manager.findOne(Cart, {
        where: {
          userId,
          isCheckoutStarted: false,
        },
        relations: this.getRelations(),
      });

      if (!userCart) {
        // Associate the session cart with the user
        sessionCart.userId = userId;
        sessionCart.sessionId = null;
        await queryRunner.manager.save(sessionCart);
        await queryRunner.commitTransaction();
        return this.findByUser(userId);
      }

      // Merge items from session cart to user cart
      if (sessionCart.items && sessionCart.items.length > 0) {
        for (const sessionCartItem of sessionCart.items) {
          const existingItem = userCart.items.find(
            (userCartItem) =>
              userCartItem.type === sessionCartItem.type &&
              userCartItem.referenceId === sessionCartItem.referenceId,
          );
          if (existingItem) {
            existingItem.quantity += sessionCartItem.quantity;
            await queryRunner.manager.save(CartItem, existingItem);
          } else {
            await queryRunner.manager.save(CartItem, {
              type: sessionCartItem.type,
              referenceId: sessionCartItem.referenceId,
              unitPrice: sessionCartItem.unitPrice,
              discount: sessionCartItem.discount,
              metadata: sessionCartItem.metadata,
              totalPrice: sessionCartItem.totalPrice,
              cart: userCart,
              quantity: sessionCartItem.quantity,
              cartId: userCart.id,
            });
          }
        }
      }

      // Remove session cart
      await queryRunner.manager.remove(sessionCart);

      // Recalculate cart totals
      userCart = await this.recalculateCartTotals(userCart.id);

      return this.findByUser(userId, {
        relations: this.getRelations(),
      });
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async recalculateCartTotals(cartId: string): Promise<Cart> {
    const cart = await this.repository.findOne({
      where: { id: cartId },
      relations: this.getRelations(),
    });

    if (!cart) {
      throw new Error(`Cart with ID ${cartId} not found`);
    }

    // Calculate subtotal
    cart.subtotal = cart.items.reduce(
      (sum, item) => sum + item.quantity * item.unitPrice,
      0,
    );

    // Calculate discount
    cart.discountAmount = cart.appliedPromotions.reduce(
      (sum, promo) => sum + promo.discountAmount,
      0,
    );

    // Calculate total (assuming tax and shipping are set separately)
    cart.totalAmount =
      cart.subtotal -
      cart.discountAmount +
      cart.taxAmount +
      cart.shippingAmount;

    return this.repository.save(cart);
  }
}
