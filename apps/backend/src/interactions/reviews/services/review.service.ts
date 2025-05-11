import { Injectable } from '@nestjs/common';
import { ReviewRepository } from '../repositories/review.repository';
import { Review } from '../entities/review.entity';
import { BaseEntityService } from '../../../common/services/base-entity.service';
import { FindManyOptions, FindOptionsWhere, Like } from 'typeorm';
import { CreateReviewDto } from '../dtos/create-review.dto';
import { UpdateReviewDto } from '../dtos/update-review.dto';
import { FilterReviewDto } from '../dtos/filter-review.dto';
import { EReviewType } from '../enums/review.type.enum';

@Injectable()
export class ReviewService extends BaseEntityService<
  Review,
  CreateReviewDto,
  UpdateReviewDto,
  FilterReviewDto,
  ReviewRepository
> {
  constructor(repository: ReviewRepository) {
    super(repository, 'Review');
  }

  createOne(data: CreateReviewDto): Promise<Review> {
    return this.repository.createOne(data);
  }

  updateOne(id: string, data: any): Promise<Review> {
    return this.repository.update(id, data);
  }

  async aggregateReview(
    referenceId: string,
    type: EReviewType,
  ): Promise<{
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    average: number;
    total: number;
  }> {
    return this.repository.aggregateReview(referenceId, type);
  }

  /**
   * Helper function to create find options from filter DTO
   */
  protected override customizeFilterOptions(
    options: FindManyOptions<Review>,
    filterDto: FilterReviewDto,
  ): FindManyOptions<Review> {
    const where = options.where as FindOptionsWhere<Review>;

    if (filterDto.referenceId && filterDto.type) {
      where.referenceId = filterDto.referenceId;
      where.type = filterDto.type;
    }

    return options;
  }

  protected getRelations(): string[] {
    return ['user'];
  }

  protected createSearchOptions(searchTerm: string): FindManyOptions<Review> {
    return {
      relations: this.getRelations(),
      where: {
        content: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<Review>,
    };
  }
}
