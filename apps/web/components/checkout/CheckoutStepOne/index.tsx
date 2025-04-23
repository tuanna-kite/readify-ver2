import React, { Dispatch, SetStateAction } from 'react';
import { isMobile, isTablet } from '@/ultils';
import CheckoutStepOneMobile from '@/components/checkout/CheckoutStepOne/mobile/mobile';
import CheckoutStepOneDesktop from 'components/checkout/CheckoutStepOne/desktop';
import BookCard from '@/components/common/BookItem';
import { ICart } from '@/hooks/useCart';
import { IProduct } from '@/hooks/useProduct';

interface ICheckoutStepOneProps {
  setStep: Dispatch<SetStateAction<number>>;
  cartData?: IProduct[];
}

export default function CheckoutStepOne({setStep, cartData}: ICheckoutStepOneProps) {

  console.log("cartData---", cartData);

  return (
    <div className="w-full">
      <div>
        {isMobile() || isTablet() ? (
          <CheckoutStepOneMobile setStep={setStep} cartData={cartData} />
        ) : (
          <CheckoutStepOneDesktop setStep={setStep} cartData={cartData} />
        )}
      </div>
      <div
        className={
          isMobile() || isTablet() ? "px-[24px] pt-10" : "px-[5%] pt-20"
        }
      >
        <div className="text-xl md:text-4xl">Khách hàng khác đã mua</div>
        <div className="px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {cartData?.map((book, index) => (
              <BookCard key={index} data={book} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
