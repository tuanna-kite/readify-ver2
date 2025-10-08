import React, { useEffect, useState } from "react";
import { Rating } from "react-simple-star-rating";
import { InformationBook } from "@/components/home/products/detail/InformationBook";
import { ActionBook } from "@/components/home/products/detail/ActionBook";
import { IProduct, useProducts } from "@/hooks/useProduct";
import { IReview } from "@/hooks/useReview";

interface IDetailsProps {
  content: IProduct;
  reviewData?: IReview;
}

const Details = ({ content, reviewData }: IDetailsProps) => {
  return (
    <div className="flex flex-col md:gap-8 gap-4">
      <div>
        <div className="text-center md:text-left text-xl md:text-4xl font-semibold">
          {content?.name}
        </div>
        <div className="pt-3 flex justify-center md:justify-start items-center">
          <div className="text-base text-text-secondary mr-1">
            {reviewData?.average}
          </div>
          <Rating
            className="flex items-center"
            style={{ display: "flex", alignItems: "center" }}
            readonly
            size={16}
            initialValue={reviewData?.average}
            allowFraction
            emptyStyle={{ display: "flex" }}
            fillStyle={{ display: "-webkit-inline-box" }}
          />
          <div className="pl-4 text-base text-text-secondary">
            ({reviewData?.total} Nhận xét)
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <InformationBook content={content} />
      </div>

      <div className="block md:hidden">
        <InformationBook content={content} />
      </div>
      <div>
        <ActionBook content={content} />
      </div>
    </div>
  );
};

export default Details;
