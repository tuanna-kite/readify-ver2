import { BadRequestException, Injectable } from '@nestjs/common';
import { Coupon } from '../coupon.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CouponsService {
  constructor(
    @InjectRepository(Coupon) private readonly couponRepo: Repository<Coupon>,
  ) {}

  async applyCoupon(
    code: string,
    userId: string,
    cartTotal: number,
  ): Promise<number> {
    const coupon = await this.couponRepo.findOne({
      where: { code, isActive: true },
      relations: ['applicableUsers'],
    });

    if (
      !coupon ||
      (coupon.expirationDate && coupon.expirationDate < new Date())
    ) {
      throw new BadRequestException('Invalid or expired coupon');
    }

    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      throw new BadRequestException('Coupon usage limit reached');
    }

    if (
      (coupon.applicableUsers ?? []).length > 0 &&
      !(coupon.applicableUsers ?? []).some((user) => user.id === userId)
    ) {
      throw new BadRequestException('This coupon is not applicable for you');
    }

    if (coupon.minOrderValue && cartTotal < coupon.minOrderValue) {
      throw new BadRequestException(
        'Order value does not meet minimum requirement',
      );
    }

    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = (coupon.value / 100) * cartTotal;
    } else {
      discount = coupon.value;
    }

    return discount;
  }
}
