import { BadRequestException, Injectable } from '@nestjs/common';
import { BaseEntityService } from '../../../common/services/base-entity.service';
import { CartItemRepository } from '../repositories/cart-item.repository';
import { CartItem } from '../entities/card-item.entity';
import { FindManyOptions, FindOptionsWhere } from 'typeorm';
import { CreateCartItemDto } from '../dto/create-cart-item.dto';
import { UpdateCartItemDto } from '../dto/update-cart-item.dto';

@Injectable()
export class CartsService extends BaseEntityService<
  CartItem,
  CreateCartItemDto,
  UpdateCartItemDto,
  any,
  CartItemRepository
> {
  constructor(repository: CartItemRepository) {
    super(repository, 'Cart');
  }

  async updateOne(id: string, data: UpdateCartItemDto): Promise<CartItem> {
    const existingItem = await this.repository.findByIdOrFail(id);
    if (existingItem?.userId !== data.userId) {
      throw new BadRequestException('You cannot update this cart item');
    }
    return this.repository.update(id, data);
  }

  async createOne(data: CreateCartItemDto): Promise<CartItem> {
    const existingItem = await this.repository.findOneBy({
      userId: data.userId,
      type: data.type,
      referenceId: data.referenceId,
    });
    if (existingItem) {
      return this.repository.update(existingItem.id, data);
    }
    return this.repository.createOne(data);
  }

  async deleteOne(id: string, userId: string): Promise<CartItem> {
    const existingItem = await this.repository.findByIdOrFail(id);
    if (existingItem?.userId !== userId) {
      throw new BadRequestException('You cannot delete this cart item');
    }
    return this.repository.softDelete(id);
  }

  protected createSearchOptions(searchTerm: string): FindManyOptions<CartItem> {
    return {
      where: {} as FindOptionsWhere<CartItem>,
    };
  }

  /**
   * Helper function to create find options from filter DTO
   */
  protected override customizeFilterOptions(
    options: FindManyOptions<CartItem>,
    filterDto: any,
  ): FindManyOptions<CartItem> {
    const where = options.where as FindOptionsWhere<CartItem>;
    if (filterDto?.userId) {
      where.userId = filterDto.userId;
    }
    return options;
  }
}
