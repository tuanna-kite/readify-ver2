import { Injectable } from '@nestjs/common';
import { BaseEntityService } from '../../../common/services/base-entity.service';
import { ReadProgress } from '../entities/read-progress.entity';
import { FindManyOptions, FindOptionsWhere, Like } from 'typeorm';
import { Favorite } from '../../favorites/entities/favorite.entity';
import { CreateReadProgressDto } from '../dtos/create-read-progress.dto';
import { ReadProgressRepository } from '../repositories/read-progress.repository';
import { FilterReadProgressDto } from '../dtos/filter-read-progress.dto';
import { UpdateReadProgressDto } from '../dtos/update-read-progress.dto';

@Injectable()
export class ReadProgressService extends BaseEntityService<
  ReadProgress,
  CreateReadProgressDto,
  UpdateReadProgressDto,
  FilterReadProgressDto,
  ReadProgressRepository
> {
  constructor(repository: ReadProgressRepository) {
    super(repository, 'FavoriReadProgresste');
  }
  createOne(data: CreateReadProgressDto): Promise<ReadProgress> {
    return this.repository.createOne(data);
  }

  updateOne(id: string, data: any): Promise<ReadProgress> {
    return this.repository.update(id, data);
  }

  upsertOne(data: CreateReadProgressDto): Promise<ReadProgress> {
    return this.repository.upsertOne(data);
  }

  async getReadProgressByProductId(
    productId: string,
    userId: string,
  ): Promise<ReadProgress | null> {
    const res = await this.repository.findOneBy({
      productId,
      userId,
    });

    console.log(res);
    return res;
  }

  protected getRelations(): string[] {
    return ['product'];
  }

  protected createSearchOptions(
    searchTerm: string,
  ): FindManyOptions<ReadProgress> {
    return {
      relations: this.getRelations(),
      where: {
        content: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<Favorite>,
    };
  }
}
