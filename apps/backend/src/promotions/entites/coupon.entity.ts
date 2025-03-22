import { ChildEntity, Column } from 'typeorm';
import { EPromotionType } from '../enums/promotion-type.enum';
import { Promotion } from './promotion.entity';

@ChildEntity(EPromotionType.COUPON)
export class Coupon extends Promotion {
  @Column({ type: 'int', nullable: true })
  usageLimit?: number;

  @Column({ type: 'int', default: 0 })
  usedCount: number;
}
