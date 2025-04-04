'use client'
import { useState } from 'react';
import CheckoutStepOne from '@/components/checkout/CheckoutStepOne';
import CheckoutStepTwo from '@/components/checkout/CheckoutStepTwo';
import CheckoutStepFinal from '@/components/checkout/CheckoutStepFinal';

export default function Checkout() {
  const [step, setStep] = useState(0)

  const renderStep = () => {
    switch (step) {
      case 0:
        return <CheckoutStepOne setStep={setStep} />
      case 1:
        return <CheckoutStepTwo setStep={setStep} />
      default:
        return <CheckoutStepFinal />
    }
  }

  return(
    <div className="mt-[100px] w-full">{renderStep()}</div>
  )
}
