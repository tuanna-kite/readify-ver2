import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsEnum,
} from 'class-validator';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';
import { EPaymentStatus } from '../constants/payment-status.enum';

export class ListPaymentDto extends PaginationOptionsDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  userId?: string;

  @IsOptional()
  @IsEnum(EPaymentStatus)
  status?: EPaymentStatus;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  provider?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  orderId?: string;
}
