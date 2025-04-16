import { isMobile } from '@/ultils';
import React, { Dispatch, SetStateAction } from 'react';
import CheckoutStepTwoDesktop from '@/components/checkout/CheckoutStepTwo/desktop';
import CheckoutStepTwoMobile from '@/components/checkout/CheckoutStepTwo/mobile';
import { ICart } from '@/hooks/useCart';
import { IProduct } from '@/hooks/useProduct';

interface ICheckoutStepTwoProps {
  setStep: Dispatch<SetStateAction<number>>;
  cartData?: IProduct[];
}

export default function CheckoutStepTwo({setStep, cartData}: ICheckoutStepTwoProps) {
  return isMobile() ? <CheckoutStepTwoMobile setStep={setStep} cartData={cartData} /> : <CheckoutStepTwoDesktop setStep={setStep} cartData={cartData} />
}
