"use client";

import { useRouter } from "next/navigation";
import { formatCurrency } from "@/ultils";
import { Routes } from "@/lib/routes/routes";
import { IProduct } from "@/hooks/useProduct";
import { getLabelStyle } from "@/utils/label";

interface PropsBook {
  data: IProduct;
}

const BookCard = ({ data }: PropsBook) => {
  const router = useRouter();

  const handleNavigateToProductDetail = () => {
    router.push(Routes.detailSlug(data.slug));
  };

  return (
    <div
      className="flex flex-col cursor-pointer"
      onClick={handleNavigateToProductDetail}
    >
      {/* Book Cover Image with HOT label */}
      <div className="relative mb-2">
        <div className="rounded-3xl overflow-hidden shadow-md">
          <img
            src={data?.thumbnail}
            alt={data?.name}
            className="w-full aspect-[3/4] object-cover"
          />
        </div>
        <div
          style={{
            background:
              "linear-gradient(90deg, rgba(2, 0, 36, 0.16) 0%, rgba(0, 0, 0, 0.2) 1.8%, rgba(255, 255, 255, 0.144) 3.2%, rgba(0, 0, 0, 0.132) 5%, rgba(247, 254, 255, 0.112) 10%, rgba(255, 255, 255, 0) 50%)",
          }}
          className="rounded-3xl absolute w-full h-full top-0 bottom-0 left-0 right-0"
        ></div>

        {/* Label */}
        {data?.label && (
          <div
            className={`rounded-l-lg rounded-bl-lg absolute top-6 right-0 ${getLabelStyle(data?.label)} text-white px-[10px] py-1 text-sm font-semibold`}
          >
            {data?.label?.toUpperCase()}
          </div>
        )}
      </div>

      {/* Book info */}
      <div className="text-lg font-medium truncate mt-5">{data?.name}</div>
      <div className="text-gray-500 text-sm">{data?.author?.name}</div>

      {/* Price info */}
      {/*<div className="flex items-center">*/}
      {/*  <span className="text-brand font-bold text-2xl mt-2.5">*/}
      {/*    {formatCurrency(data?.price)}*/}
      {/*  </span>*/}
      {/*  <span className="text-gray-400 line-through text-lg ml-2">*/}
      {/*    {formatCurrency(data?.originalPrice)}*/}
      {/*  </span>*/}
      {/*</div>*/}
    </div>
  );
};

export default BookCard;
