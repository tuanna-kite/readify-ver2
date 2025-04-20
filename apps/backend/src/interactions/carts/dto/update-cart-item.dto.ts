import { CreateCartItemDto } from './create-cart-item.dto';
import { PickType } from '@nestjs/swagger';

export class UpdateCartItemDto extends PickType(CreateCartItemDto, [
  'referenceId',
  'userId'
]) {}
