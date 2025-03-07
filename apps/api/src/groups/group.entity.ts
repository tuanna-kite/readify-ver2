import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { Permission } from '../permissions/permission.entity';
import User from '../users/user.entity';

@Entity('groups')
export class Group {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  name: string; // e.g., "marketing", "sales"

  @Column({ unique: true, nullable: false })
  slug: string;

  @ManyToMany(() => User, (user) => user.groups)
  users: User[];

  @ManyToMany(() => Permission, { cascade: true, eager: true }) // ✅ Auto-save permissions
  @JoinTable()
  permissions: Permission[];
}
