import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Voucher } from '../voucher.entity';
import { Repository } from 'typeorm';

@Injectable()
export class VouchersService {
  constructor(
    @InjectRepository(Voucher)
    private readonly voucherRepo: Repository<Voucher>,
  ) {}

  async redeemVoucher(
    code: string,
    userId: string,
    orderTotal: number,
  ): Promise<number> {
    const voucher = await this.voucherRepo.findOne({
      where: { code },
      relations: ['user'],
    });

    if (!voucher || voucher.user.id !== userId || voucher.isRedeemed) {
      throw new BadRequestException('Invalid voucher');
    }

    if (voucher.expirationDate && voucher.expirationDate < new Date()) {
      throw new BadRequestException('Voucher expired');
    }

    const discount = Math.min(voucher.balance, orderTotal);
    voucher.balance -= discount;

    if (voucher.balance === 0) {
      voucher.isRedeemed = true;
    }

    await this.voucherRepo.save(voucher);
    return discount;
  }
}
