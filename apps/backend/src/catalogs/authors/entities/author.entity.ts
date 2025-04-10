import { Column, Entity, OneToMany } from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { BaseCatalogEntity } from '../../core/entities/base-catalog.entity';

@Entity('authors')
export class Author extends BaseCatalogEntity {
  @Column({ type: 'varchar', nullable: false, length: 512 })
  name: string;

  @Column({ type: 'varchar', nullable: true, length: 512 })
  image?: string;

  @OneToMany(() => Product, (product) => product.author, {
    onDelete: 'SET NULL',
  })
  products?: Product[];

  @Column({ type: 'text', nullable: false })
  introduction: string;

  @Column({ type: 'varchar', nullable: true, length: 1024 })
  email?: string;

  @Column({ type: 'varchar', nullable: true, length: 1024 })
  facebookProfile?: string;

  @Column({ type: 'varchar', nullable: true, length: 1024 })
  youtubeProfile?: string;
}
