import { Promotion } from '../entities/promotion.entity';

export interface IDiscountResult {
  appliedPromotions: Promotion[];
  totalDiscount: number;
  discountBreakdown: Array<{
    promotion: Promotion;
    discount: number;
  }>;
  originalTotal: number;
  finalTotal: number;
}
