import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  TableInheritance,
  OneToMany,
} from 'typeorm';
import { EPromotionType } from '../enums/promotion-type.enum';
import { PromotionTarget } from './promotion-target.entity';

@Entity('promotions')
@TableInheritance({ column: { type: 'varchar', name: 'type' } })
export abstract class Promotion {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  code: string;

  @Column({
    enum: EPromotionType,
    type: 'enum',
  })
  promotionType: EPromotionType;

  @Column({ type: 'integer' })
  value: number;

  @Column({ type: 'integer' })
  minTotalPrice?: number;

  @Column({ type: 'decimal' })
  maxDiscount?: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ type: 'timestamp', nullable: true })
  startDate?: Date;

  @Column({ type: 'timestamp', nullable: true })
  endDate?: Date;

  @OneToMany(() => PromotionTarget, (target) => target.promotion)
  targets: PromotionTarget[];
}
