import TitlePage from "@/components/products/TitlePage";
import React from 'react';
import ContentProduct from '@/components/products/ContentProduct';

const Product = () => {
  return (
    <>
      <TitlePage />
      <div className="max-w-7xl mx-auto px-6">
        <ContentProduct title="Phổ biến nhất" />
      </div>
    </>
  )
}

export default Product