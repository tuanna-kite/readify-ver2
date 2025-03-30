import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { Promotion } from './promotion.entity';

@Entity('promotion_usage_logs')
export class PromotionUsageLog extends EntityWithTimestamp {
  @ManyToOne(() => Promotion, (promotion) => promotion.usageLogs, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'promotion_id' })
  promotion: Promotion;

  @Column({ name: 'user_id', nullable: true })
  userId: string;

  @Column({ name: 'order_id', nullable: true })
  orderId: string;

  @Column({ type: 'int', name: 'discount_amount' })
  discountAmount: number;
}
