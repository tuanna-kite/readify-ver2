import { Entity, Column, ManyToOne, ManyToMany, OneToMany, JoinColumn } from 'typeorm';
import { Series } from '../../series/entities/series.entity';
import { Bundle } from '../../bundles/entities/bundle.entity';
import { Author } from '../../authors/entities/author.entity';
import { Category } from '../../categories/entities/category.entity';
import { Tag } from '../../tags/tag.entity';
import { EProductLabel, EProductStatus } from '../enums/product-label.enum';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';

@Entity('products')
export class Product extends BaseCatalogEntity {
  @Column()
  thumbnail: string;

  @Column({ unique: true })
  slug: string;

  @Column()
  summary: string;

  @Column({ type: 'text' })
  description: string;

  @Column()
  price: number;

  @Column({ nullable: true })
  originalPrice?: number;

  @Column({ default: 0 })
  stock: number;

  @Column({ nullable: true })
  code: string;

  @Column({ nullable: true })
  publisher: string;

  @Column({ default: 0 })
  numberOfPages: number;

  @Column({
    enum: EProductStatus,
    nullable: false,
    default: EProductStatus.PUBLISHED,
  })
  status: EProductStatus;

  @Column()
  year: number;

  @Column({ select: false })
  file: string;

  @Column({
    enum: EProductLabel,
    nullable: true,
  })
  label?: EProductLabel;

  @Column({ default: false })
  isExclusive: boolean;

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

  @ManyToMany(() => Bundle, (bundle) => bundle.products, {
    nullable: true,
  })
  bundles?: Bundle[];

  @ManyToMany(() => Category, (category) => category.products)
  categories: Category[];

  @ManyToMany(() => Tag, (tag) => tag.products)
  tags?: Tag[];
}
