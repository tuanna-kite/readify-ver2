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

  @OneToOne(() => Discount, (discount) => discount.flashSale)
  @JoinColumn()
  discounts: Discount;
}
