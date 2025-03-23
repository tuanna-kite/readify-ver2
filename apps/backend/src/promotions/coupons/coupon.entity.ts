import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Product } from '../../catalogs/products/product.entity';
import User from '../../identity/users/user.entity';
import { Bundle } from '../../catalogs/bundles/bundle.entity';
import { Series } from '../../catalogs/series/series.entity';

@Entity('coupons')
export class Coupon {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  code: string;

  @Column({ type: 'enum', enum: ['percentage', 'fixed'] })
  type: 'percentage' | 'fixed';

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  value: number;

  @Column({ type: 'decimal', nullable: true })
  minOrderValue?: number;

  @Column({ type: 'int', nullable: true })
  usageLimit?: number;

  @Column({ type: 'int', default: 0 })
  usedCount: number;

  @Column({ type: 'timestamp', nullable: true })
  expirationDate?: Date;

  @Column({ default: true })
  isActive: boolean;

  @ManyToMany(() => Product, { nullable: true })
  @JoinTable()
  applicableProducts?: Product[];

  @ManyToMany(() => Bundle, { nullable: true })
  @JoinTable()
  applicableBundles?: Bundle[];

  @ManyToMany(() => Series, { nullable: true })
  @JoinTable()
  applicableSeries?: Series[];

  @ManyToMany(() => User, { nullable: true })
  @JoinTable()
  applicableUsers?: User[];
}
