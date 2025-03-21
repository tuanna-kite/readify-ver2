import { Injectable } from '@nestjs/common';
import { Discount } from '../discount.entity';
import { CreateDiscountDto } from '../dto/create-discount.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { UsersService } from '../../../identity/users/providers/users.service';
import { ProductsService } from '../../../catalogs/products/providers/products.service';

@Injectable()
export class DiscountsService {
  constructor(
    @InjectRepository(Discount) private discountRepo: Repository<Discount>,
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  async createDiscount(dto: CreateDiscountDto): Promise<Discount> {
    const discount = this.discountRepo.create(dto);

    if (!dto.applyToAllUsers && dto.userIds?.length) {
      discount.users = await this.usersService.findManyByIds(dto.userIds);
    }

    if (!dto.applyToAllProducts && dto.productIds?.length) {
      discount.products = await this.productsService.findManyBySlugs(
        dto.productIds,
      );
    }

    return this.discountRepo.save(discount);
  }

  isDiscountApplicableToUser(userId: string, discount: Discount): boolean {
    if (discount.applyToAllUsers) return true;
    return discount.users?.some((user) => user.id === userId) ?? false;
  }

  isDiscountApplicableToProduct(
    productId: string,
    discount: Discount,
  ): boolean {
    if (discount.applyToAllProducts) return true;
    return (
      discount.products?.some((product) => product.id === productId) ?? false
    );
  }
}
