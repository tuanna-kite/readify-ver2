import React from "react";
import TitlePageFlashSale from "@/components/flash-sale/TitlePageFlashSale";
import ListFlashSale from "@/components/flash-sale/ListFlashSale";

const FlashSale = () => {
  return (
    <>
      <TitlePageFlashSale />
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto">
        <ListFlashSale />
      </div>
    </>
  );
};

export default FlashSale;