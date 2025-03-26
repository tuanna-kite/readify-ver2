import TitlePage from "@/components/products/TitlePage";
import React from 'react';
import ContentProduct from '@/components/products/ContentProduct';

const Product = () => {
  return (
    <>
      <TitlePage />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ContentProduct title="Phổ biến nhất" />
      </div>
    </>
  )
}

export default Product