import { ChildEntity, Column } from 'typeorm';
import { EPromotionType } from '../enums/promotion-type.enum';
import { Promotion } from './promotion.entity';

@ChildEntity(EPromotionType.DISCOUNT)
export class Discount extends Promotion {
  @Column({ default: false })
  isPercentage: boolean;

  @Column({ type: 'boolean', default: true })
  applyToAllProducts: boolean;
}
