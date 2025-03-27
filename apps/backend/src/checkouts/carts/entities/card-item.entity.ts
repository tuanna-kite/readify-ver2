import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { Cart } from './cart.entity';
import { ECartItemType } from '../enums/cart-item.type.enum';
import { SimpleColumnType } from 'typeorm/driver/types/ColumnTypes';

@Entity('cart_items')
export class CartItem extends EntityWithTimestamp {
  @ManyToOne(() => Cart, (cart) => cart.items, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'cart_id' })
  cart: Cart;

  @Column()
  cartId: string;

  @Column({
    enum: ECartItemType,
  })
  type: ECartItemType;

  @Column()
  referenceId: string;

  @Column('int')
  quantity: number;

  @Column('int')
  unitPrice: number;

  @Column('int', { default: 0 })
  discount: number;

  @Column('int' )
  totalPrice: number;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;
}
