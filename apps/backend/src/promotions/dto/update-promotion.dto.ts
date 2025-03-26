import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreatePromotionDto } from './create-promotion.dto';

export class UpdatePromotionDto extends PartialType(CreatePromotionDto) {
  @ApiProperty({
    description:
      'Whether to replace existing rules (true) or merge with existing rules (false)',
    required: false,
    default: false,
  })
  replaceRules?: boolean;
}
