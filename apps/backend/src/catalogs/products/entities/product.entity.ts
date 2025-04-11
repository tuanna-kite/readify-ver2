import {
  Entity,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  Index, OneToMany,
} from 'typeorm';
import { Series } from '../../series/entities/series.entity';
import { Bundle } from '../../bundles/entites/bundle.entity';
import { Author } from '../../authors/entities/author.entity';
import { Category } from '../../categories/entites/category.entity';
import { Tag } from '../../tags/tag.entity';
import { EProductLabel } from '../enums/product-label.enum';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';
import { Review } from '../../reviews/entities/review.entity';

@Entity('products')
export class Product extends BaseCatalogEntity {
  @ManyToOne(() => Author)
  @Index()
  author: Author;

  @ManyToMany(() => Category, (category) => category.products, {
    nullable: false,
  })
  @JoinTable()
  categories: Category[];

  @Column({
    type: 'varchar',
    nullable: false,
    name: 'short_description',
  })
  shortDescription: string;

  @Column({ type: 'text', nullable: false })
  description: string;

  @Column({ type: 'integer', nullable: false })
  price: number;

  @Column({ type: 'integer', nullable: false })
  year: number;

  @ManyToOne(() => Series, (series) => series.products, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  series?: Series;

  @ManyToMany(() => Bundle, (bundle) => bundle.products, {
    nullable: true,
  })
  bundles?: Bundle[];

  @ManyToMany(() => Tag, (tag) => tag.products)
  @JoinTable()
  tags?: Tag[];

  @Column({
    enum: EProductLabel,
    nullable: true,
  })
  label?: EProductLabel;

  @OneToMany(() => Review , (review) => review.product)
  reviews?: Review[];
}
