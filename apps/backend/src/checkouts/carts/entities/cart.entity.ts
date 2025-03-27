import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';
import User from '../../../identity/users/user.entity';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { CartItem } from './card-item.entity';
import { CartPromotion } from './cart-promotion.entity';

@Entity('carts')
export class Cart extends EntityWithTimestamp {
  @ManyToOne(() => User)
  user: User;

  @Column()
  userId?: string | null;

  @Column('varchar', { nullable: true })
  sessionId?: string | null;

  @OneToMany(() => CartItem, (item) => item.cart, { cascade: true })
  items: CartItem[];

  @OneToMany(() => CartPromotion, (promotion) => promotion.cart, {
    cascade: true,
  })
  appliedPromotions: CartPromotion[];

  @Column({ type: 'integer', default: 0 })
  subtotal: number;

  @Column({ type: 'integer', default: 0 })
  discountAmount: number;

  @Column({ type: 'integer', default: 0 })
  taxAmount: number;

  @Column({ type: 'integer', default: 0 })
  shippingAmount: number;

  @Column({ type: 'integer', default: 0 })
  totalAmount: number;

  @Column({ default: false })
  isCheckoutStarted: boolean;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;
}
