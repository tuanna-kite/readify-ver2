import React, { FunctionComponent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CloseCircle } from "iconsax-react";

interface OwnProps {
  navigateToFlashSale: () => void;
  onClose: () => void;
}

type Props = OwnProps;

const FlashSaleHeader: FunctionComponent<Props> = (props) => {
  const { navigateToFlashSale, onClose } = props;
  const [timeLeft, setTimeLeft] = useState(3300);

  useEffect(() => {
    if (timeLeft <= 0) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // 🔹 Lấy số giờ, phút, giây từ timeLeft
  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  return (
    <motion.div className="bg-zinc-950 relative">
      <div
        onClick={onClose}
        className="cursor-pointer p-2 absolute right-2 lg:top-[50%] lg:translate-y-[-50%] top-2"
      >
        <CloseCircle size="20" color="#FFFFFF" />
      </div>
      <div className="md:max-w-3xl max-w-sm lg:max-w-5xl xl:max-w-7xl mx-auto items-start lg:flex-row flex-col flex lg:items-center justify-between px-6 py-4.5">
        <div
          onClick={navigateToFlashSale}
          className="cursor-pointer flex-col lg:flex-row flex gap-1"
        >
          <svg
            className="hidden lg:block"
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20.895 12.5067H17.29V4.10667C17.29 2.14667 16.2283 1.75 14.9333 3.22L14 4.28167L6.10166 13.265C5.01666 14.49 5.47166 15.4933 7.105 15.4933H10.71V23.8933C10.71 25.8533 11.7717 26.25 13.0667 24.78L14 23.7183L21.8983 14.735C22.9833 13.51 22.5283 12.5067 20.895 12.5067Z"
              fill="#800020"
            />
          </svg>
          <span className="text-primary-500 lg:text-lg text-base font-semibold">
            FLASH SALE!
          </span>
          <span className="lg:text-lg text-white text-xs">
            Mua ngay để nhận được ưu đãi trong thời gian có hạn
          </span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="text-sm font-semibold text-white">
            KẾT THÚC TRONG
          </span>
          <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
            {String(hours).padStart(2, "0")}
          </div>
          <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
            {String(minutes).padStart(2, "0")}
          </div>
          <div className="h-8 w-10 flex items-center justify-center bg-zinc-800 rounded-lg p-1.5 text-xl text-primary-500 font-semibold">
            {String(seconds).padStart(2, "0")}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FlashSaleHeader;
