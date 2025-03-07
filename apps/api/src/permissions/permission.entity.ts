import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Group } from '../groups/group.entity';

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', unique: true })
  slug: string; // e.g., "create_post", "edit_product"

  @Column({ type: 'varchar', unique: true })
  name: string;

  @ManyToMany(() => Group, (group) => group.permissions)
  groups: Group[];
}
