"use client";

import React from "react";
import Image from "next/image";
import { Connect } from "@/components/home/Connect";
import { useParams } from "next/navigation";
import { useProducts } from "@/hooks/useProduct";
import Details from "@/components/home/products/detail/Details";
import { useReview } from "@/hooks/useReview";
import About from "@/components/home/products/detail/About";
import Feedback from "@/components/home/products/detail/Feedback";
import Favorite from "@/components/home/products/detail/Favorite";
import LoadingScreen from "@/app/Loading";

const BookNotFound = () => {
  return (
    <div className="py-[156px] text-center text-xl">
      Không tồn tại sách này!
    </div>
  );
};

function DetailProduct() {
  const params = useParams();
  const slug = params?.slug;

  if (!slug) {
    return <BookNotFound />;
  }

  const { data: detail, isLoading } = useProducts().getProductBySlug(
    slug as string,
  );

  const {
    data: reviewData,
    refetch: refetchReview,
    isLoading: isLoadingReview,
  } = useReview().getReviewById(detail?.id, {
    enabled: !!detail,
  });

  if (isLoading || isLoadingReview) {
    return (
      <div className="flex h-200 items-center">
        <LoadingScreen />
      </div>
    );
  }

  return detail ? (
    <div className="py-[156px] md:px-6 px-3">
      <div className="flex md:gap-16 gap-6 md:flex-row flex-col">
        <div className="basis-7/20">
          <div className="sticky top-[156px] drop-shadow-lg">
            <Image
              className="rounded-3xl"
              width={714}
              priority
              height="1080"
              src={detail!.thumbnail}
              alt={detail!.name}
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
        {}
        <div className="basis-2/3 flex flex-col gap-12">
          <Details content={detail} reviewData={reviewData!} />
          <About content={detail} />
          <Feedback
            content={detail}
            refetchReview={refetchReview}
            review={reviewData!}
          />
        </div>
      </div>

      <Favorite />
      <Connect />
    </div>
  ) : (
    <BookNotFound />
  );
}

export default DetailProduct;
