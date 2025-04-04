import { isMobile } from '@/ultils';
import React, { Dispatch, SetStateAction } from 'react';
import CheckoutStepTwoDesktop from '@/components/checkout/CheckoutStepTwo/desktop';
import CheckoutStepTwoMobile from '@/components/checkout/CheckoutStepTwo/mobile';

interface ICheckoutStepTwoProps {
  setStep: Dispatch<SetStateAction<number>>
}

export default function CheckoutStepTwo({setStep}: ICheckoutStepTwoProps) {
  return isMobile() ? <CheckoutStepTwoMobile setStep={setStep} /> : <CheckoutStepTwoDesktop setStep={setStep} />
}
