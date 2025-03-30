import { PartialType } from '@nestjs/mapped-types';
import { CreatePromotionDto } from './create-promotion.dto';
import { ApiProperty } from '@nestjs/swagger';

export class UpdatePromotionDto extends PartialType(CreatePromotionDto) {
  @ApiProperty({
    description:
      'Whether to replace existing rules (true) or merge with existing rules (false)',
    required: false,
    default: false,
  })
  replaceRules?: boolean;
}
