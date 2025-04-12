import { Column, Entity, JoinTable, ManyToMany } from 'typeorm';
import { Product } from '../products/entities/product.entity';
import { BaseCatalogEntity } from '../core/entities/base-catalog.entity';

@Entity('tags')
export class Tag extends BaseCatalogEntity {
  @Column({ type: 'varchar', length: 255, unique: true })
  slug: string;

  @ManyToMany(() => Product, (product) => product.tags)
  @JoinTable()
  products?: Product[];
}
