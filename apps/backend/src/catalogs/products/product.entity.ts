import {
  Entity,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  Index,
} from 'typeorm';
import { Series } from '../series/series.entity';
import { Bundle } from '../bundles/bundle.entity';
import { Author } from '../authors/author.entity';
import { Category } from '../categories/category.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { Tag } from '../tags/tag.entity';
import { EProductLabel } from './enums/product-label.enum';

@Entity('products')
export class Product extends EntityWithTimestamp {
  @Column({
    type: 'varchar',
    nullable: false,
  })
  title: string;

  @Column({ type: 'varchar', nullable: false, unique: true })
  @Index()
  slug: string;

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
}
