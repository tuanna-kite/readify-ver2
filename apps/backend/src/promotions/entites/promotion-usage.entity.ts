import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';
import User from '../../identity/users/user.entity';
import { Promotion } from './promotion.entity';

@Entity('promotion_usages')
export class PromotionUsage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Promotion, { onDelete: 'CASCADE' })
  promotion: Promotion;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user: User;

  @CreateDateColumn()
  usedAt: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  discountAmount: number;
}
