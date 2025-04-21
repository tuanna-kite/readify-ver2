import {
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';
import { PaginationOptionsDto } from '../../../common/dto/pagination-options.dto';

export class ListOrderDto extends PaginationOptionsDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  userId?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  status?: string;

  @IsOptional()
  @IsDateString()
  @IsNotEmpty()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  @IsNotEmpty()
  endDate?: string;
}
