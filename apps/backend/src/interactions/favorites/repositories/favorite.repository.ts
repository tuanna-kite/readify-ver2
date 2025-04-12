import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginationService } from '../../../common/services/pagination.service';
import { Favorite } from '../entities/favorite.entity';
import { BaseRepository } from '../../../common/repositories/base.repository';
import { CreateFavoriteDto } from '../dtos/create-favorite.dto';

export class FavoriteRepository extends BaseRepository<Favorite> {
  constructor(
    @InjectRepository(Favorite)
    repository: Repository<Favorite>,
    paginationService: PaginationService,
  ) {
    super(repository, paginationService, 'Favorite');
  }

  async upsertOne(data: CreateFavoriteDto): Promise<Favorite> {
    const existingFavorite = await this.repository.findOne({
      where: {
        userId: data.userId,
        referenceId: data.referenceId,
        type: data.type,
      },
    });

    if (existingFavorite) {
      return this.update(existingFavorite.id, data);
    } else {
      return this.createOne(data);
    }
  }
}
