"use client";

import TitlePage from "@/components/home/products/TitlePage";
import React, { useEffect, useMemo } from "react";
import ContentProduct from "@/components/home/products/ContentProduct";
import { Connect } from "@/components/home/Connect";
import { ELabel } from "@/lib/apis/interfaces";
import { useRouter, useSearchParams } from "next/navigation";
import { useCategory } from "@/hooks/useCategory";

const Product = () => {
  const params = useSearchParams();
  const router = useRouter();
  const allParams = Object.fromEntries(params.entries());

  const { data, isLoading } = useCategory().getCategoryBySlug(
    allParams?.category,
  );

  useEffect(() => {
    if (allParams && allParams.category) {
    }
  }, [allParams, router]);

  return (
    <>
      <TitlePage
        title={data?.name || ""}
        description={data?.description ?? ""}
      />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto px-6">
        <ContentProduct category={data?.id ?? ""} />
        <Connect />
      </div>
    </>
  );
};

export default Product;
