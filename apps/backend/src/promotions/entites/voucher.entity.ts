import { ChildEntity, Column, ManyToOne } from 'typeorm';
import User from '../../identity/users/user.entity';
import { EPromotionType } from '../enums/promotion-type.enum';
import { Promotion } from './promotion.entity';

@ChildEntity(EPromotionType.VOUCHER)
export class Voucher extends Promotion {
  @ManyToOne(() => User, { nullable: false })
  user: User;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  balance: number;

  @Column({ default: false })
  isRedeemed: boolean;
}
