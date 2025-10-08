import { Injectable } from '@nestjs/common';
import { FavoriteRepository } from '../repositories/favorite.repository';
import { Favorite } from '../entities/favorite.entity';
import { BaseEntityService } from '../../../common/services/base-entity.service';
import { FindManyOptions, FindOptionsWhere, Like } from 'typeorm';
import { CreateFavoriteDto } from '../dtos/create-favorite.dto';
import { UpdateFavoriteDto } from '../dtos/update-favorite.dto';
import { FilterFavoriteDto } from '../dtos/filter-favorite.dto';

@Injectable()
export class FavoriteService extends BaseEntityService<
  Favorite,
  CreateFavoriteDto,
  UpdateFavoriteDto,
  FilterFavoriteDto,
  FavoriteRepository
> {
  constructor(repository: FavoriteRepository) {
    super(repository, 'Favorite');
  }

  createOne(data: CreateFavoriteDto): Promise<Favorite> {
    return this.repository.createOne(data);
  }

  updateOne(id: string, data: any): Promise<Favorite> {
    return this.repository.update(id, data);
  }

  upsertOne(data: CreateFavoriteDto): Promise<Favorite> {
    return this.repository.upsertOne(data);
  }

  protected createSearchOptions(searchTerm: string): FindManyOptions<Favorite> {
    return {
      relations: this.getRelations(),
      where: {
        content: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<Favorite>,
    };
  }

  async getStatus(userId: string, referenceId: string) {
    return this.repository.findOneBy({
      userId,
      referenceId,
    });
  }
}
