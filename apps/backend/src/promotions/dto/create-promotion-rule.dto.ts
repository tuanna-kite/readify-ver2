import { IsEnum, IsNotEmpty, IsObject } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EPromotionRuleType } from '../enums/promotion-rule-type.enum';
import { EPromotionRuleOperator } from '../enums/promotion-rule-operator.enum';

export class CreatePromotionRuleDto {
  @ApiProperty({
    description: 'Type of rule',
    enum: EPromotionRuleType,
    example: EPromotionRuleType.CART_TOTAL,
  })
  @IsEnum(EPromotionRuleType)
  type: EPromotionRuleType;

  @ApiProperty({
    description: 'Operator for rule evaluation',
    enum: EPromotionRuleOperator,
    example: EPromotionRuleOperator.GREATER_THAN,
  })
  @IsEnum(EPromotionRuleOperator)
  operator: EPromotionRuleOperator;

  @ApiProperty({
    description: 'Value for rule comparison',
    example: { amount: 100000 },
  })
  @IsObject()
  @IsNotEmpty()
  value: any;
}
