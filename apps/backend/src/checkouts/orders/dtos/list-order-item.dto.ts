import {
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';

export class ListOrderItemDto extends PaginationOptionsDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  userId?: string;
}
