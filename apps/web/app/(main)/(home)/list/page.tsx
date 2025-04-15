"use client";

import TitlePage from "@/components/home/products/TitlePage";
import React, { useEffect, useMemo } from "react";
import ContentProduct from "@/components/home/products/ContentProduct";
import { Connect } from "@/components/home/Connect";
import { ELabel } from "@/lib/apis/interfaces";
import { useRouter, useSearchParams } from "next/navigation";

const Product = () => {
  const params = useSearchParams();
  const router = useRouter();
  const allParams = Object.fromEntries(params.entries());
  const [label, setLabel] = React.useState<ELabel | undefined>();

  useEffect(() => {
    if (allParams) {
      setLabel(allParams?.label as ELabel);
    }
  }, [allParams, router]);

  const renderTitle = useMemo(() => {
    switch (label) {
      case ELabel.new:
        return "Mới cập nhật";
      case ELabel.bestSeller:
        return "Best Seller";
      case ELabel.trending:
        return "Thịnh hành";
      case ELabel.hot:
        return "Sách hot";
      case ELabel.exclusive:
        return "Nội dung độc quyền";
      case ELabel.popular:
        return "Sách phổ biến";
      case ELabel.recommended:
        return "Đề xuất";
      default:
        return "Sách điện tử";
    }
  }, [label]);

  return (
    <>
      <TitlePage
        title={renderTitle}
        description="Non sit tincidunt viverra praesent accumsan non consequat.."
      />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ContentProduct title={renderTitle} />
        <Connect />
      </div>
    </>
  );
};

export default Product;