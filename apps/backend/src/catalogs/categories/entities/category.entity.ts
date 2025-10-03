import {
  Column,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';

@Entity('categories')
export class Category extends BaseCatalogEntity {
  @Column({ nullable: true })
  parentId?: string;

  @Column({ nullable: true })
  description?: string;

  @ManyToOne(() => Category, (category) => category.children, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  parent?: Category;

  @OneToMany(() => Category, (category) => category.parent)
  children?: Category[];

  @ManyToMany(() => Product, (product) => product.categories)
  @JoinTable()
  products?: Product[];
}
