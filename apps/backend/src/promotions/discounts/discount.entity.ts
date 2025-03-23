import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { FlashSale } from '../flash-sales/flash-sale.entity';
import { EDiscountType } from './enums/discount-type.enum';
import User from '../../identity/users/user.entity';
import { Product } from '../../catalogs/products/product.entity';
import { Bundle } from '../../catalogs/bundles/bundle.entity';
import { Series } from '../../catalogs/series/series.entity';

@Entity('discounts')
export class Discount {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: EDiscountType,
    default: EDiscountType.PERCENTAGE,
  })
  type: EDiscountType;

  @Column({ type: 'decimal', precision: 5, scale: 2 }) // e.g., 10.00 = 10%
  value: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  minPrice?: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  maxDiscount?: number;

  @OneToOne(() => FlashSale, (flashSale) => flashSale.discounts, {
    onDelete: 'CASCADE',
  })
  flashSale: FlashSale;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  minTotalPrice?: number; // ✅ Minimum subtotal required to apply

  @Column({ default: false })
  applyToAllUsers: boolean;

  @Column({ default: false })
  applyToAllProducts: boolean;

  @ManyToMany(() => User)
  @JoinTable()
  users?: User[];

  @ManyToMany(() => Product)
  @JoinTable()
  products?: Product[];

  @ManyToMany(() => Bundle)
  @JoinTable()
  bundles?: Bundle[];

  @ManyToMany(() => Series)
  @JoinTable()
  series?: Series[];
}
