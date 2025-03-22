import { Column, Entity, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { Cart } from './cart.entity';
import { ECartItemType } from './enums/cart-item.type.enum';

@Entity('cart_items')
export class CartItem extends EntityWithTimestamp {
  @ManyToOne(() => Cart, (cart) => cart.items)
  cart: Cart;

  @Column({
    enum: ECartItemType,
  })
  itemType: ECartItemType;

  @Column()
  referenceId: string;

  @Column('int')
  quantity: number;

  @Column('integer')
  unitPrice: number;
}
