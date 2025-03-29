import React from 'react';

export const PriceSales = () => {
  return (
    <div className="flex gap-6 items-center justify-center md:justify-start">
      <div className="text-sm md:text-lg text-text-secondary line-through">
        199.000đ
      </div>
      <div className="text-primary text-2xl md:text-4xl font-semibold">99.000đ</div>
    </div>
  )
}
