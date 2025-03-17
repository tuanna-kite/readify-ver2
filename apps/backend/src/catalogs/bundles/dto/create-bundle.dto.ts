import { IsArray, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateBundleDto {
  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  slug: string;

  @IsNotEmpty()
  @IsInt()
  discount: number;

  @IsNotEmpty()
  @IsArray()
  @IsString({ each: true })
  products: string[];
}
