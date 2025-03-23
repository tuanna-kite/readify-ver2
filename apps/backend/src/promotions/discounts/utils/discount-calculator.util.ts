import { Discount } from '../discount.entity';
import { EDiscountType } from '../enums/discount-type.enum';

export function applyDiscount(
  originalPrice: number,
  discount: Discount,
): { finalPrice: number; appliedDiscount: number } {
  if (
    discount.minTotalPrice &&
    originalPrice < Number(discount.minTotalPrice)
  ) {
    return { finalPrice: originalPrice, appliedDiscount: 0 };
  }

  let discountAmount = 0;

  if (discount.type === EDiscountType.PERCENTAGE) {
    discountAmount = (originalPrice * Number(discount.value)) / 100;
  } else if (discount.type === EDiscountType.FIXED) {
    discountAmount = Number(discount.value);
  }

  if (discount.maxDiscount && discountAmount > discount.maxDiscount) {
    discountAmount = discount.maxDiscount;
  }

  const finalPrice = Math.max(originalPrice - discountAmount, 0);

  return { finalPrice, appliedDiscount: discountAmount };
}
