import { Injectable } from '@nestjs/common';
import { ReviewRepository } from '../repositoties/review.repositoty';
import { Review } from '../entities/review.entity';
import { BaseEntityService } from '../../../common/services/base-entity.service';
import { FindManyOptions, FindOptionsWhere, Like } from 'typeorm';
import { CreateReviewDto } from '../dtos/create-review.dto';
import { UpdateReviewDto } from '../dtos/update-review.dto';
import { FilterReviewDto } from '../dtos/filter-review.dto';
import { Promotion } from '../../../promotions/entities/promotion.entity';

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

  async aggregateReview(productId: string): Promise<{
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    average: number;
    total: number;
  }> {
    return this.repository.aggregateReview(productId);
  }

  protected createSearchOptions(searchTerm: string): FindManyOptions<Review> {
    return {
      relations: this.getRelations(),
      where: {
        content: Like(`%${searchTerm}%`),
      } as FindOptionsWhere<Promotion>,
    };
  }
}
