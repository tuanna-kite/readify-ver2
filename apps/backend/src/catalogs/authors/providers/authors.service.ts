import { ConflictException, Injectable } from '@nestjs/common';
import { CreateAuthorDto } from '../dto/create-author.dto';
import { Author } from '../entities/author.entity';
import { AuthorRepository } from '../repositories/author.repository';
import { CatalogHelperService } from '../../core/services/catalog-helper.service';
import { BaseCatalogService } from '../../core/services/base-catalog.service';
import { UpdateAuthorDto } from '../dto/update-author.dto';
import { FindManyOptions, FindOptionsSelect } from 'typeorm';
import { FilterAuthorDto } from '../dto/filter-author.dto';

@Injectable()
export class AuthorsService extends BaseCatalogService<
  Author,
  CreateAuthorDto,
  UpdateAuthorDto,
  FilterAuthorDto,
  AuthorRepository
> {
  constructor(
    repository: AuthorRepository,
    catalogHelper: CatalogHelperService,
  ) {
    super(repository, catalogHelper, 'Author');
  }

  /**
   * Creates a new author entry in the database.
   *
   * @param createDto - Data required to create the author
   * @returns The created Author entity
   * @throws ConflictException - If the slug is already taken
   */
  override async createOne(createDto: CreateAuthorDto): Promise<Author> {
    if (createDto.slug) {
      const existingAuthor = await this.repository.findBySlug(createDto.slug);

      if (existingAuthor) {
        throw new ConflictException('Author with this slug already exists.');
      }
    }

    const slug = createDto.slug
      ? createDto.slug
      : await this.createSlug(createDto.name);

    return this.repository.createOne({ ...createDto, slug });
  }

  override async updateOne(
    id: string,
    updateDto: UpdateAuthorDto,
  ): Promise<Author> {
    const author = await this.findById(id);

    let slug = updateDto.slug ?? author.slug;
    if (updateDto.name && updateDto.slug!) {
      slug = await this.createSlug(updateDto.name);
    }

    return this.repository.update(id, {
      ...updateDto,
      slug,
    });
  }

  protected override getSelect(): FindOptionsSelect<Author> {
    return {
      id: true,
      name: true,
      slug: true,
      email: true,
      introduction: true,
      facebookProfile: true,
      youtubeProfile: true,
      products: { id: true, name: true },
    };
  }

  protected override getRelations(): string[] {
    return ['products'];
  }

  protected override customizeFilterOptions(
    options: FindManyOptions<Author>,
    filterDto: FilterAuthorDto,
  ): FindManyOptions<Author> {
    return super.customizeFilterOptions(options, filterDto);
  }
}
