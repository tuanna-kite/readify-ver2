import TitlePage from "@/components/products/TitlePage";
import React from 'react';
import ContentProduct from '@/components/products/ContentProduct';
import TitlePageFlashSale from '@/components/flash-sale/TitlePageFlashSale';
import ListFlashSale from '@/components/flash-sale/ListFlashSale';

const FlashSale = () => {
  return (
    <>
      <TitlePageFlashSale />
      <div className="max-w-7xl mx-auto px-6">
        <ListFlashSale />
      </div>
    </>
  )
}

export default FlashSale