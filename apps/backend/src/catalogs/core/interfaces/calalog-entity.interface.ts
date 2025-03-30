import { ISoftDeletableEntity } from '../../../common/interfaces/base-entity.interface';


/**
 * Base interface for all catalog entities
 */
export interface ICatalogEntity extends ISoftDeletableEntity {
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
