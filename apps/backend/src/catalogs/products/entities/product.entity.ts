import {
  Entity,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  Index,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Series } from '../../series/entities/series.entity';
import { Bundle } from '../../bundles/entities/bundle.entity';
import { Author } from '../../authors/entities/author.entity';
import { Category } from '../../categories/entities/category.entity';
import { Tag } from '../../tags/tag.entity';
import { EProductLabel } from '../enums/product-label.enum';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';
import { Review } from '../../reviews/entities/review.entity';

@Entity('products')
export class Product extends BaseCatalogEntity {
  @Column()
  thumbnail: string;

  @Column()
  summary: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  price: number;

  @Column({ nullable: true })
  originalPrice?: number;

  @Column()
  year: number;

  @Column({
    enum: EProductLabel,
    nullable: true,
  })
  label?: EProductLabel;

  @Column({ nullable: true })
  seriesId?: string;

  @Column({ nullable: true })
  authorId: string;

  @ManyToOne(() => Series, (series) => series.products, {
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  series?: Series;

  @ManyToOne(() => Author, (author) => author.products)
  @JoinColumn()
  author: Author;

  @OneToMany(() => Review, (review) => review.product)
  reviews?: Review[];

  @ManyToMany(() => Bundle, (bundle) => bundle.products, {
    nullable: true,
  })
  bundles?: Bundle[];

  @ManyToMany(() => Category, (category) => category.products)
  categories: Category[];

  @ManyToMany(() => Tag, (tag) => tag.products)
  tags?: Tag[];
}
