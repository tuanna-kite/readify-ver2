import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { EPromotionType } from '../enums/promotion-type.enum';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { EPromotionStatus } from '../enums/promotion-status.enum';
import { Product } from '../../catalogs/products/entities/product.entity';
import { Category } from '../../catalogs/categories/entities/category.entity';
import { PromotionRule } from './promotion-rule.entity';
import { PromotionUsageLog } from './promotion-usage-log.entity';

@Entity('promotions')
export class Promotion extends EntityWithTimestamp {
  @Column({ length: 100 })
  name: string;

  @Column({ length: 100, unique: true })
  code: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: EPromotionType,
    default: EPromotionType.PERCENTAGE,
  })
  type: EPromotionType;

  @Column({ type: 'int' })
  value: number;

  @Column({ type: 'timestamp', nullable: true, name: 'valid_from' })
  validFrom?: Date;

  @Column({ type: 'timestamp', nullable: true, name: 'valid_to' })
  validTo?: Date;

  @Column({ type: 'int', nullable: true, name: 'usage_limit' })
  usageLimit?: number;

  @Column({ type: 'int', default: 0, name: 'usage_count' })
  usageCount: number;

  @Column({ type: 'int', nullable: true, name: 'minimum_order_amount' })
  minimumOrderAmount?: number;

  @Column({
    type: 'enum',
    enum: EPromotionStatus,
    default: EPromotionStatus.ACTIVE,
  })
  status: EPromotionStatus;

  @Column({ type: 'boolean', default: false, name: 'is_for_new_customers' })
  isForNewCustomers: boolean;

  @Column({ type: 'boolean', default: false, name: 'is_combinable' })
  isCombinable: boolean;

  @ManyToMany(() => Product)
  @JoinTable({ name: 'promotion_products' })
  products?: Product[];

  @ManyToMany(() => Category)
  @JoinTable({ name: 'promotion_categories' })
  categories?: Category[];

  @OneToMany(() => PromotionRule, (rule) => rule.promotion)
  rules: PromotionRule[];

  @OneToMany(() => PromotionUsageLog, (log) => log.promotion)
  usageLogs: PromotionUsageLog[];

  /**
   * Check if promotion is currently valid based on date constraints
   */
  isValid(): boolean {
    const now = new Date();

    if (this.validFrom && this.validFrom > now) {
      return false;
    }

    if (this.validTo && this.validTo < now) {
      return false;
    }

    if (this.usageLimit && this.usageCount >= this.usageLimit) {
      return false;
    }

    return this.status === EPromotionStatus.ACTIVE;
  }

  discountAmount(totalAmount: number): number {
    switch (this.type) {
      case EPromotionType.FIXED_AMOUNT:
        return this.value;
      case EPromotionType.PERCENTAGE:
        return (totalAmount * this.value) / 100;
      default:
        return 0;
    }
  }
}
