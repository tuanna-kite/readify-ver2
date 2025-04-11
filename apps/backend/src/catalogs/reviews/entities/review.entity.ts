import { Column, Entity, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { Product } from '../../products/entities/product.entity';
import User from '../../../identity/users/user.entity';

@Entity('reviews')
export class Review extends EntityWithTimestamp {
  @Column()
  productId: string;

  @Column()
  userId: string;

  @ManyToOne(() => Product, (product) => product.reviews)
  product?: Product;

  @ManyToOne(()=>User , (user) => user.reviews)
  user?: User;

  @Column({ type: 'integer' })
  rating: number;

  @Column({ type: 'text' })
  content: string;
}