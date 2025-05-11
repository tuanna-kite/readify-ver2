"use client";

import React from "react";
import Image from "next/image";
import { Connect } from "@/components/home/Connect";
import { useParams } from "next/navigation";
import { useProducts } from '@/hooks/useProduct';
import Details from '@/components/home/products/detail/Details';
import { useReview } from '@/hooks/useReview';
import About from '@/components/home/products/detail/About';
import Feedback from '@/components/home/products/detail/Feedback';
import Favorite from '@/components/home/products/detail/Favorite';
import { useOpenDialogStore } from '@/store/useOpenDialog';

function DetailProduct() {
  const params = useParams();
  const slug = params?.slug as string;

  if (!slug) {
    return <div>Không tìm thấy sản phẩm</div>;
  }

  const {data: detail} = useProducts().getProductBySlug(slug);

  const {data: reviewData} = useReview().getReviewById(detail?.id, {
    enabled: !!detail
  })

  const {data: checkBuy} = useProducts().getCheckBuy(detail?.id, {
    enabled: !!detail
  })

  console.log("checkBuy---", checkBuy);

  if (!detail) {
    return <div>Đang tải...</div>;
  }

  return (
    <div className="py-[156px] md:px-6 px-3">
      <div className="flex md:gap-16 gap-6 md:flex-row flex-col">
        <div className="basis-1/3">
          <div className="sticky top-[156px]">
            <Image
              className="rounded-3xl"
              width={714}
              height="1080"
              src={detail?.thumbnail}
              alt={detail?.name}
            />
            <div
              style={{
                background:
                  "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
              }}
              className="rounded-3xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
            ></div>
          </div>
        </div>
        <div className="basis-2/3 flex flex-col gap-12">
          <Details content={detail} reviewData={reviewData}/>
          <About content={detail}/>
          <Feedback content={detail} review={reviewData}/>
        </div>
      </div>

      <Favorite />
      <Connect />
    </div>
  );
}

export default DetailProduct;
