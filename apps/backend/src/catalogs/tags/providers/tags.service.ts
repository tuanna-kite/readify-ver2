import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from '../tag.entity';
import { In, Repository } from 'typeorm';
import { CreateTagDto } from '../dto/create-tag.dto';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag) private readonly repository: Repository<Tag>,
  ) {}

  async findByIds(ids: string[]) {
    const tags = await this.repository.find({
      where: {
        slug: In(ids),
      },
    });

    if (tags.length === ids.length) {
      throw new NotFoundException('Invalid tag ids');
    }

    return tags;
  }

  async createOne(createTagDto: CreateTagDto) {
    const existing = await this.repository.findOneBy({
      slug: createTagDto.slug,
    });

    if (existing) {
      throw new ConflictException('Tag already exists');
    }

    const tag = this.repository.create(createTagDto);
    return await this.repository.save(tag);
  }
}
