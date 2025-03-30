import { ECartItemType } from './enums/cart-item.type.enum';

export interface ICartItem {
  itemId: string;
  referenceId: string;
  itemType: ECartItemType;
  quantity: number;
  unitPrice: number;
  discount?: number;
  totalPrice: number;
  metadata?: Record<string, any>;
}
