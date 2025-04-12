import { Column, Entity, JoinTable, ManyToMany, OneToMany } from 'typeorm';
import { Exclude } from 'class-transformer';
import { ERole } from '../auth/enums/role.enum';
import { Group } from '../groups/group.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { VerificationCode } from '../verifications/verification-code.entity';
import { Review } from '../../interactions/reviews/entities/review.entity';

@Entity('users')
class User extends EntityWithTimestamp {
  @Column({ type: 'varchar', nullable: false, name: 'first_name' })
  firstName: string;

  @Column({ type: 'varchar', nullable: false, name: 'last_name' })
  lastName: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Column({ type: 'varchar', length: 255 })
  @Exclude()
  password: string;

  @Column({
    type: 'boolean',
    default: false,
    nullable: false,
    name: 'email_verified',
  })
  emailVerified: boolean;

  @Column({
    type: 'enum',
    enum: ERole,
    default: ERole.USER,
    nullable: false,
  })
  role: ERole;

  @ManyToMany(() => Group, (group) => group.users)
  @JoinTable()
  groups: Group[];

  @OneToMany(
    () => VerificationCode,
    (verificationCode) => verificationCode.user,
  )
  verificationCodes: VerificationCode[];

  @OneToMany(()=> Review, (review) => review.user)
  reviews: Review[];
}

export default User;
