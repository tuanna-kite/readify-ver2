import { Column, Entity, JoinTable, ManyToMany, OneToMany } from 'typeorm';
import { Exclude, Expose } from 'class-transformer';
import { ERole } from '../auth/enums/role.enum';
import { Group } from '../groups/group.entity';
import { EntityWithTimestamp } from '../../common/entities/entity-with-timestamp.entity';
import { VerificationCode } from '../verifications/verification-code.entity';
import { Review } from '../../interactions/reviews/entities/review.entity';
import { EGender } from '../auth/enums/gender.enum';
import { ReadProgress } from '../../interactions/read-progress/entities/read-progress.entity';

@Entity('users')
class User extends EntityWithTimestamp {
  @Column({ type: 'varchar', nullable: false, name: 'first_name' })
  firstName: string;

  @Column({ type: 'varchar', nullable: false, name: 'last_name' })
  lastName: string;

  @Column({ type: 'varchar', length: 255 })
  email: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  username?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  phone?: string;

  @Column({ type: 'time without time zone', nullable: true })
  dob?: Date;

  @Column({
    type: 'enum',
    enum: EGender,
    default: EGender.OTHER,
    nullable: false,
  })
  gender: EGender;

  @Column({ type: 'varchar', length: 255, nullable: true })
  address?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  district?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  city?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  ward?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Exclude()
  avatar?: string | null;

  @Expose()
  get avatarUrl() {
    return this.avatar
      ? `${process.env.DOMAIN}/${this.avatar.replace(/\\/g, '/')}`
      : null;
  }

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

  @OneToMany(() => Review, (review) => review.user)
  reviews: Review[];

  @OneToMany(() => ReadProgress, (readProgress) => readProgress.user)
  readProgresses: ReadProgress[];
}

export default User;
