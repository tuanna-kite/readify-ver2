import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReadProgress } from '../entities/read-progress.entity';
import { CreateReadProgressDto } from '../dtos/create-read-progress.dto';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { PaginationService } from '../../../common/services/pagination.service';

export class ReadProgressRepository extends BaseRepository<ReadProgress> {
  constructor(
    @InjectRepository(ReadProgress)
    repository: Repository<ReadProgress>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'ReadProgress');
  }

  async upsertOne(data: CreateReadProgressDto): Promise<ReadProgress> {
    const existingReadProgress = await this.repository.findOne({
      where: {
        userId: data.userId,
        productId: data.productId,
      },
    });

    if (existingReadProgress) {
      return this.update(existingReadProgress.id, {
        ...data,
        lastReadAt: new Date(),
      });
    } else {
      return this.createOne(data);
    }
  }
}
