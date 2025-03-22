import {
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
} from 'typeorm';
import { Promotion } from './promotion.entity';
import { ETargetType } from '../enums/target-type.enum';

@Entity('promotion_targets')
export class PromotionTarget {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Promotion, (promotion) => promotion.targets, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  promotion: Promotion;

  @Column({ type: 'uuid' })
  referenceId: string;

  @Column({ type: 'enum', enum: ETargetType })
  targetType: ETargetType;
}
