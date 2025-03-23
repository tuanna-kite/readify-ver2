import { isMobile } from '@/ultils';
import React from 'react';
import CheckoutStepTwoDesktop from '@/components/checkout/CheckoutStepTwo/desktop';
import CheckoutStepTwoMobile from '@/components/checkout/CheckoutStepTwo/mobile';

export default function CheckoutStepTwo() {
  return (
    <>{isMobile() ? <CheckoutStepTwoMobile /> : <CheckoutStepTwoDesktop />}</>
  )
}
