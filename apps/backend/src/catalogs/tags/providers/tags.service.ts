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
    @InjectRepository(Tag) private readonly tagRepository: Repository<Tag>,
  ) {}

  async findManyBySlugs(slugs: string[]) {
    const tags = await this.tagRepository.find({
      where: {
        slug: In(slugs),
      },
    });

    if (tags.length === slugs.length) {
      throw new NotFoundException('Invalid tag slugs');
    }

    return tags;
  }

  async createOne(createTagDto: CreateTagDto) {
    const existing = await this.tagRepository.findOneBy({
      slug: createTagDto.slug,
    });

    if (existing) {
      throw new ConflictException('Tag already exists');
    }

    const tag = this.tagRepository.create(createTagDto);
    return await this.tagRepository.save(tag);
  }
}
