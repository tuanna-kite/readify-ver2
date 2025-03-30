import { Entity, Column, OneToMany } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';

@Entity()
export class Series extends EntityWithTimestamp {
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  slug: string;

  @Column({ nullable: true })
  description: string;

  @OneToMany(() => Product, (product) => product.series, { cascade: true })
  products?: Product[];
}
