import { Injectable } from '@nestjs/common';
import { CartItem } from '../../interactions/carts/entities/card-item.entity';
import { Promotion } from '../entities/promotion.entity';
import { IDiscountResult } from '../interfaces/discount-result.interface';

@Injectable()
export class PromotionCalculatorService {
  /**
   * TODO: Calculate the best combination of promotions to apply to a cart
   */
  // calculateOptimalPromotions(
  //   cart: CartItem[],
  //   availablePromotions: Promotion[],
  // ): IDiscountResult {}

  /**
   * TODO: Calculate discount for a single promotion
   */
  private calculatePromotionDiscount(
    promotion: Promotion,
    cart: CartItem[],
    cartTotal: number,
  ): number {
    return 0;
  }

  /**
   * TODO: Calculate discount for BUY_X_GET_Y promotion type
   */
  private calculateBuyXGetYDiscount(
    promotion: Promotion,
    cart: CartItem[],
  ): number {
    return 0;
  }

  /**
   * TODO: Calculate discount for BUNDLE promotion type
   */
  private calculateBundleDiscount(
    promotion: Promotion,
    cart: CartItem[],
  ): number {
    return 0;
  }
}
