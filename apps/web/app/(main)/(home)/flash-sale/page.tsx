import TitlePage from "@/components/home/products/TitlePage";
import React from 'react';
import ContentProduct from '@/components/home/products/ContentProduct';
import TitlePageFlashSale from '@/components/flash-sale/TitlePageFlashSale';
import ListFlashSale from '@/components/flash-sale/ListFlashSale';

const FlashSale = () => {
  return (
    <>
      <TitlePageFlashSale />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ListFlashSale />
      </div>
    </>
  )
}

export default FlashSale