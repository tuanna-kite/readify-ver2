import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Tag } from '../tag.entity';
import { In, Repository } from 'typeorm';
import { DeepPartial } from 'typeorm/common/DeepPartial';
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

  async updateOne(id: string, data: DeepPartial<Tag>): Promise<Tag> {
    const tag = await this.repository.findOne({ where: { id } });
    if (!tag) {
      throw new NotFoundException('Tag not found');
    }
    if (data.slug && data.slug !== tag.slug) {
      const existing = await this.repository.findOne({ where: { slug: data.slug } });
      if (existing) {
        throw new ConflictException('Tag already exists');
      }
    }
    Object.assign(tag, data);
    return this.repository.save(tag);
  }

  async deleteOne(id: string): Promise<boolean> {
    const tag = await this.repository.findOne({ where: { id } });
    if (!tag) {
      throw new NotFoundException('Tag not found');
    }
    await this.repository.remove(tag);
    return true;
  }
}
