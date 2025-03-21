import { Column, Entity, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { Cart } from '../carts/cart.entity';

@Entity('cart_items')
export class CartItem extends EntityWithTimestamp {
  @ManyToOne(() => Cart, (cart) => cart.items)
  cart: Cart;

  @Column()
  productType: 'product' | 'series' | 'bundle';

  @Column()
  referenceId: string;

  @Column('int')
  quantity: number;

  @Column('decimal')
  unitPrice: number;
}
