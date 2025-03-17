import { Entity, Column, ManyToMany, JoinTable } from 'typeorm';
import { Permission } from '../permissions/permission.entity';
import User from '../users/user.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';

@Entity('groups')
export class Group extends EntityWithTimestamp {
  @Column({ nullable: false })
  name: string;

  @Column({ unique: true, nullable: false })
  slug: string; // e.g., "marketing", "sales"

  @ManyToMany(() => User, (user) => user.groups)
  users: User[];

  @ManyToMany(() => Permission, { cascade: true, eager: true }) // ✅ Auto-save permissions
  @JoinTable()
  permissions: Permission[];
}
