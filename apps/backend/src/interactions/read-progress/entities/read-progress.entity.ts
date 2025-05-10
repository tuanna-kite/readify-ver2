import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import User from '../../../identity/users/user.entity';
import { EReadProgressStatus } from '../enums/read-progress.status.enum';
import { Product } from '../../../catalogs/products/entities/product.entity';

@Entity('read_progress')
@Index(['userId', 'productId'], { unique: true })
export class ReadProgress extends EntityWithTimestamp {
  @Column()
  userId: string;

  @Column()
  productId: string;

  @Column({ type: 'int', nullable: true })
  chapter: number;

  @Column({ type: 'int', nullable: true })
  page: number;

  @Column({ type: 'timestamp', nullable: true })
  lastReadAt: Date;

  @Column({ type: 'varchar', default: EReadProgressStatus.IN_PROGRESS })
  status: EReadProgressStatus;

  @Column({ type: 'json', nullable: true })
  metadata: Record<string, any>;

  @ManyToOne(() => User, (user) => user.readProgresses)
  @JoinColumn()
  user?: User;

  @ManyToOne(() => Product)
  @JoinColumn()
  product?: Product;
}
