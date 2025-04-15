import React, { useState } from "react";
import { Rating } from "react-simple-star-rating";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Button } from "@/components/ui/button";
import { PriceSales } from "@/components/home/products/detail/PriceSales";
import { InformationBook } from "@/components/home/products/detail/InformationBook";
import { ActionBook } from "@/components/home/products/detail/ActionBook";
import { IProduct } from '@/hooks/useProduct';
import { IReview } from '@/hooks/useReview';

interface IDetailsProps {
  content?: IProduct;
  reviewData?: IReview
}

const Details = ({content, reviewData}: IDetailsProps) => {
  const [valueClassify, setValueClassify] = useState<string[]>([]);
  return (
    <div className="flex flex-col md:gap-8 gap-4">
      <div>
        <div className="text-center md:text-left text-xl md:text-4xl font-semibold">
          {content?.name}
        </div>
        <div className="pt-3 flex justify-center md:justify-start items-center">
          <div className="text-base text-text-secondary mr-1">{reviewData?.average}</div>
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
          <div className="pl-4 text-base text-text-secondary">({reviewData?.total} Nhận xét)</div>
        </div>
      </div>
      <div className="block md:hidden">
        <ActionBook content={content}/>
      </div>
      <div className="block md:hidden">
        <PriceSales content={content}/>
      </div>
      <div className="hidden md:block">
        <InformationBook content={content}/>
      </div>
      <div className="hidden md:block">
        <PriceSales content={content}/>
      </div>
      <div className="flex md:gap-8 gap-4 items-start flex-col md:flex-row">
        <div className="shrink-0 text-base text-text-secondary pt-1.5">
          Phân loại
        </div>
        <ToggleGroup
          type="multiple"
          className="grid grid-cols-2 md:grid-cols-1 lg:grid-cols-3 gap-2"
          value={valueClassify}
          onValueChange={(val) => setValueClassify(val)}
        >
          <ToggleGroupItem
            variant="custom-outline"
            value="bold1"
            aria-label="Toggle bold"
          >
            <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
              <div className="text-sm font-light">Tập 1</div>
              <div className="text-sm font-light">99.000đ</div>
            </div>
          </ToggleGroupItem>
          <ToggleGroupItem
            variant="custom-outline"
            value="bold2"
            aria-label="Toggle bold"
          >
            <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
              <div className="text-sm font-light">Tập 2</div>
              <div className="text-sm font-light">99.000đ</div>
            </div>
          </ToggleGroupItem>
          <ToggleGroupItem
            variant="custom-outline"
            value="bold3"
            aria-label="Toggle bold"
          >
            <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
              <div className="text-sm font-light">Tập 3</div>
              <div className="text-sm font-light">99.000đ</div>
            </div>
          </ToggleGroupItem>
          <ToggleGroupItem
            className="hidden md:flex"
            variant="custom-outline"
            value="bold4"
            aria-label="Toggle bold"
          >
            <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
              <div className="text-sm font-light">Tập 4</div>
              <div className="text-sm font-light">99.000đ</div>
            </div>
          </ToggleGroupItem>
          <ToggleGroupItem
            className="hidden md:flex"
            variant="custom-outline"
            value="bold5"
            aria-label="Toggle bold"
          >
            <div className="py-2 px-3.5 rounded-lg flex justify-between w-[200px]">
              <div className="text-sm font-light">Đặc Biệt</div>
              <div className="text-sm font-light">99.000đ</div>
            </div>
          </ToggleGroupItem>
          <Button
            size="sm"
            variant="outline"
            className="h-9 rounded-lg px-3.5 border-zinc-300 hover:border-zinc-300 gap-2 flex justify-center"
          >
            <div className="text-sm text-text-secondary font-semibold">
              Xem thêm
            </div>
            <svg
              width="21"
              height="20"
              viewBox="0 0 21 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.5253 15.6833C12.3669 15.6833 12.2086 15.625 12.0836 15.5C11.8419 15.2583 11.8419 14.8583 12.0836 14.6167L16.7003 10L12.0836 5.38334C11.8419 5.14167 11.8419 4.74167 12.0836 4.50001C12.3253 4.25834 12.7253 4.25834 12.9669 4.50001L18.0253 9.55834C18.2669 9.80001 18.2669 10.2 18.0253 10.4417L12.9669 15.5C12.8419 15.625 12.6836 15.6833 12.5253 15.6833Z"
                fill="#71717B"
              />
              <path
                d="M17.442 10.625H3.41699C3.07533 10.625 2.79199 10.3417 2.79199 10C2.79199 9.65833 3.07533 9.375 3.41699 9.375H17.442C17.7837 9.375 18.067 9.65833 18.067 10C18.067 10.3417 17.7837 10.625 17.442 10.625Z"
                fill="#71717B"
              />
            </svg>
          </Button>
        </ToggleGroup>
      </div>
      <div className="block md:hidden">
        <InformationBook content={content}/>
      </div>
      <div className="hidden md:block">
        <ActionBook content={content}/>
      </div>
    </div>
  );
};

export default Details;