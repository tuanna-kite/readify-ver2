import { Column, Entity, ManyToMany } from 'typeorm';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { Product } from '../products/product.entity';

@Entity('tags')
export class Tag extends EntityWithTimestamp {
  @Column({ type: 'varchar', length: 255, unique: true })
  slug: string;

  @ManyToMany(() => Product, (product) => product.tags)
  products?: Product[];
}
