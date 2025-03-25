import {
  IBaseEntity,
  ISoftDeletableEntity,
} from '../../../common/repositories/base.repository';

/**
 * Base interface for all catalog entities
 */
export interface ICatalogEntity extends IBaseEntity, ISoftDeletableEntity {
  slug: string;
  name: string;
}

/**
 * Interface for catalog entities with description
 */
export interface IDescribableCatalogEntity extends ICatalogEntity {
  description: string;
  shortDescription?: string;
}
