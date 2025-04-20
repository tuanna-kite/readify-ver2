import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { ECartItemType } from '../enums/cart-item.type.enum';
import User from '../../../identity/users/user.entity';

@Entity('cart_items')
export class CartItem extends EntityWithTimestamp {
  @ManyToOne(() => User)
  @JoinColumn()
  user?: User;

  @Column()
  userId: string;

  @Column({
    enum: ECartItemType,
  })
  type: ECartItemType;

  @Column()
  referenceId: string;

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;
}
