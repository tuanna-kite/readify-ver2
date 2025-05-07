import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { Order } from 'src/checkouts/orders/entities/order.entity';
import { EPaymentStatus } from '../constants/payment-status.enum';

@Entity('payments')
export class Payment extends EntityWithTimestamp {
  @Column({ type: 'varchar' })
  orderId: string;

  @OneToOne(() => Order, (order) => order.payment)
  @JoinColumn()
  order?: Order;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ type: 'varchar' })
  currency: string;

  @Column({ type: 'varchar' })
  provider: string;

  @Column({ type: 'varchar' })
  payUrl: string;

  @Column({ type: 'varchar', nullable: true })
  deeplink?: string;

  @Column({ type: 'varchar', nullable: true })
  qrCodeUrl?: string;

  @Column({ type: 'varchar', nullable: true })
  deeplinkMiniApp?: string;

  @Column({ type: 'varchar', nullable: true, default: EPaymentStatus.PENDING })
  status?: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata?: Record<string, any>;
}
