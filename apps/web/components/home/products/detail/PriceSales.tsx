import React from 'react';
import { IProduct } from '@/hooks/useProduct';
import { formatCurrency } from '@/ultils';

interface IPriceSalesProps {
  content?: IProduct;
}

export const PriceSales = ({content}: IPriceSalesProps) => {
  return (
    <div className="flex gap-6 items-center justify-center md:justify-start">
      <div className="text-sm md:text-lg text-text-secondary line-through">
        {formatCurrency(content?.originalPrice)}đ
      </div>
      <div className="text-primary text-2xl md:text-4xl font-semibold">{formatCurrency(content?.price)}đ</div>
    </div>
  )
}
