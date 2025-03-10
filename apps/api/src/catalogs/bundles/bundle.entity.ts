import { Entity, Column, ManyToMany, JoinTable } from 'typeorm';
import { Product } from '../products/product.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';

@Entity('bundles')
export class Bundle extends EntityWithTimestamp {
  @Column({
    type: 'varchar',
    nullable: false,
  })
  name: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  slug: string;

  @Column({ type: 'integer', nullable: true })
  discount: number; // Discount percentage (e.g., 10% off)

  @ManyToMany(() => Product, (product) => product.bundles, { cascade: true })
  @JoinTable()
  products: Product[];
}
