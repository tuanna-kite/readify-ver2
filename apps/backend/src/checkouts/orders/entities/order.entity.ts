import { Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { OrderItem } from './order-item.entity';
import { EOrderStatus } from '../enums/order-status.enum';
import User from '../../../identity/users/user.entity';
import { Exclude, Expose } from 'class-transformer';
import { Payment } from 'src/checkouts/payments/entities/payment.entity';
import { PromotionUsageLog } from '../../../promotions/entities/promotion-usage-log.entity';

@Entity('orders')
export class Order extends EntityWithTimestamp {
  @Column({ type: 'varchar', default: EOrderStatus.PENDING })
  status?: EOrderStatus;

  @Column({ nullable: true })
  note?: string;

  @OneToMany(() => OrderItem, (item) => item.order, { cascade: true })
  items?: OrderItem[];

  @OneToOne(() => Payment, (payment) => payment.order, { cascade: true })
  payment?: Payment;

  @OneToMany(() => PromotionUsageLog, (log) => log.order, { cascade: true })
  promotionUsageLogs?: PromotionUsageLog[];

  @Column({ type: 'varchar' })
  @Exclude()
  lastDigits: string;

  @Expose()
  get code() {
    return `RDF_${this.createdAt.getTime()}_${this.lastDigits}`;
  }

  @Column()
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn()
  user?: User;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;
}
