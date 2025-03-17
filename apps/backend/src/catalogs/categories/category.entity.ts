import {
  Column,
  Entity,
  Index,
  ManyToMany,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Product } from '../products/product.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';

@Entity('categories')
export class Category extends EntityWithTimestamp {
  @Column({ type: 'varchar', length: 255, nullable: false })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: false, unique: true })
  @Index()
  slug: string;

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
