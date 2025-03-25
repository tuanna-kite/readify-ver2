import { Entity, Index, ManyToMany, ManyToOne, OneToMany } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';

@Entity('categories')
export class Category extends BaseCatalogEntity {
  @ManyToOne(() => Category, (category) => category.subCategories, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @Index()
  parentCategory?: Category;

  @OneToMany(() => Category, (category) => category.parentCategory)
  subCategories?: Category[];

  @ManyToMany(() => Product, (product) => product.categories)
  products?: Product[];
}
