import { ICatalogEntity } from '../interfaces/calalog-entity.interface';
import { EntityWithTimestamp } from '../../../common/entities/entity-with-timestamp.entity';
import { Column, Index } from 'typeorm';

export abstract class BaseCatalogEntity
  extends EntityWithTimestamp
  implements ICatalogEntity
{
  @Column({ type: 'varchar', unique: true })
  @Index()
  slug: string;

  @Column({
    type: 'varchar',
    nullable: false,
  })
  name: string;
}
