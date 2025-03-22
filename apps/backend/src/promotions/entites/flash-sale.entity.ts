import { ChildEntity, Column } from 'typeorm';
import { EPromotionType } from '../enums/promotion-type.enum';
import { Promotion } from './promotion.entity';

@ChildEntity(EPromotionType.FLASH_SALE)
export class FlashSale extends Promotion {
  @Column({ type: 'boolean', default: true })
  applyToAllProducts: boolean;
}
