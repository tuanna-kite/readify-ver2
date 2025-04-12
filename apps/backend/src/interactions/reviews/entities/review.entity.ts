import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import User from '../../../identity/users/user.entity';
import { EReviewType } from '../enums/review.type.enum';
import { Bundle } from '../../../catalogs/bundles/entities/bundle.entity';
import { Product } from 'src/catalogs/products/entities/product.entity';
import { Series } from '../../../catalogs/series/entities/series.entity';

@Entity('reviews')
export class Review extends EntityWithTimestamp {
  @Column()
  userId: string;

  @Column({
    enum: EReviewType,
  })
  type: EReviewType;

  @Column()
  referenceId: string;

  @ManyToOne(() => User, (user) => user.reviews)
  @JoinColumn()
  user?: User;

  @Column({ type: 'integer' })
  rating: number;

  @Column({ type: 'text' })
  content: string;

  reference?: Product | Bundle | Series
}
