import {
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';

export class ListPaymentDto extends PaginationOptionsDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  userId?: string;
}
