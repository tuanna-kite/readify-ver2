import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { Order } from './order.entity';
import { EOrderItemType } from '../enums/order-item.type.enum';

@Entity('order_items')
export class OrderItem extends EntityWithTimestamp {
  @Column()
  orderId: string;

  @ManyToOne(() => Order, (order) => order.items, { onDelete: 'CASCADE' })
  @JoinColumn()
  order?: Order;

  @Column({
    enum: EOrderItemType,
  })
  type: EOrderItemType;

  @Column()
  referenceId: string;

  @Column()
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;
}
