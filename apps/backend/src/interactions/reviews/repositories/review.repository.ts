import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { Review } from '../entities/review.entity';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { EReviewType } from '../enums/review.type.enum';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(
    @InjectRepository(Review)
    repository: Repository<Review>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Review');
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
    console.log('aggregateReview:', referenceId);
    const [ratingCounts, averageResult] = await Promise.all([
      this.repository
        .createQueryBuilder('review')
        .select('review.rating', 'rating')
        .addSelect('COUNT(*)', 'count')
        .where('review.referenceId = :referenceId', { referenceId })
        .groupBy('review.rating')
        .getRawMany(),

      this.repository
        .createQueryBuilder('review')
        .select('AVG(review.rating)', 'avg')
        .where('review.referenceId = :referenceId', { referenceId })
        .getRawOne(),
    ]);
    console.log(ratingCounts, averageResult);
    const stats = { total: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    ratingCounts.forEach((ratingCount) => {
      stats[ratingCount.rating] = parseInt(ratingCount.count, 10);
      stats.total += stats[ratingCount.rating];
    });
    return {
      ...stats,
      average: parseFloat(parseFloat(averageResult.avg).toFixed(1)) || 0,
    };
  }
}
