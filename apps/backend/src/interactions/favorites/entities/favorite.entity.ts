import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import User from '../../../identity/users/user.entity';
import { Product } from '../../../catalogs/products/entities/product.entity';
import { Bundle } from '../../../catalogs/bundles/entities/bundle.entity';
import { Series } from '../../../catalogs/series/entities/series.entity';
import { EFavoriteType } from '../enums/favorite.type.enum';

@Entity('favorites')
export class Favorite extends EntityWithTimestamp {
  @Column()
  userId: string;

  @Column({
    enum: EFavoriteType,
  })
  type: EFavoriteType;

  @Column()
  referenceId: string;

  @ManyToOne(()=>User , (user) => user.reviews)
  @JoinColumn()
  user?: User;

  reference?: Product | Bundle | Series
}