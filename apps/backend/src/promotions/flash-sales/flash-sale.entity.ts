import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Product } from '../../catalogs/products/product.entity';
import { Discount } from '../discounts/discount.entity';
import { Bundle } from '../../catalogs/bundles/bundle.entity';
import { Series } from '../../catalogs/series/series.entity';

@Entity('flash_sales')
export class FlashSale {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'timestamp' })
  startDate: Date;

  @Column({ type: 'timestamp' })
  endDate: Date;

  @Column({ default: false, name: 'apply_to_all' })
  applyToAll: boolean;

  @ManyToMany(() => Product)
  @JoinTable()
  products?: Product[];

  @ManyToMany(() => Bundle)
  @JoinTable()
  bundles?: Bundle[];

  @ManyToMany(() => Series)
  @JoinTable()
  series?: Series[];

  @OneToOne(() => Discount, (discount) => discount.flashSale)
  @JoinColumn()
  discounts: Discount;
}
