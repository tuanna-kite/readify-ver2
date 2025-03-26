import { FindManyOptions, FindOptionsSelect } from 'typeorm';

export interface IEntityService<
  TEntity,
  TCreateDto,
  TUpdateDto extends Partial<TCreateDto>,
  TFilterDto,
> {
  updateOne(id: string, data: TUpdateDto): Promise<TEntity>;
  createOne(data: TCreateDto): Promise<TEntity>;

  getSelect(): FindOptionsSelect<TEntity>;
  getRelations(): string[];

  createFindOptions(filterDto?: TFilterDto): FindManyOptions<TEntity>;
  customizeFilterOptions(
    options: FindManyOptions<TEntity>,
    filterDto: TFilterDto,
  ): FindManyOptions<TEntity>;
}
