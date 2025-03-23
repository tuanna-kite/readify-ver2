import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import User from '../../identity/users/user.entity';

@Entity('vouchers')
export class Voucher {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  code: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  value: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  balance: number;

  @Column({ type: 'timestamp', nullable: true })
  expirationDate?: Date;

  @ManyToOne(() => User, { nullable: false })
  user: User;

  @Column({ default: false })
  isRedeemed: boolean;
}
