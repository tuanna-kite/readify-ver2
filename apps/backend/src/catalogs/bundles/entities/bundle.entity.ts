import { Entity, Column, ManyToMany, JoinTable } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';

@Entity('bundles')
export class Bundle extends BaseCatalogEntity {
  @Column({
    type: 'varchar',
    nullable: false,
  })
  name: string;

  @Column({ type: 'integer', nullable: true })
  discount?: number; // Discount percentage (e.g., 10% off)

  @ManyToMany(() => Product, (product) => product.bundles, { cascade: true })
  @JoinTable()
  products: Product[];
}
