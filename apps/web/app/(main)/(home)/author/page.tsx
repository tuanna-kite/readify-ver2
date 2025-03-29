import TitlePage from "@/components/home/products/TitlePage";
import React from 'react';
import ContentProduct from '@/components/home/products/ContentProduct';
import { Connect } from '@/components/home/Connect';
import ListAuthor from '@/components/home/author/ListAuthor';

const Product = () => {
  return (
    <>
      <TitlePage title="Tác giả" description="Non sit tincidunt viverra praesent accumsan non consequat.."/>
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ListAuthor />
        <Connect />
      </div>
    </>
  )
}

export default Product