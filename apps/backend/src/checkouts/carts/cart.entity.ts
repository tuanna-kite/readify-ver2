import { Entity, ManyToOne, OneToMany } from 'typeorm';
import User from '../../identity/users/user.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { CartItem } from '../cart-items/card-item.entity';

@Entity('carts')
export class Cart extends EntityWithTimestamp {
  @ManyToOne(() => User)
  user: User;

  @OneToMany(() => CartItem, (item) => item.cart, { cascade: true })
  items: CartItem[];
}
