'use client'
import { useState } from 'react';
import CheckoutStepOne from '@/components/checkout/CheckoutStepOne';
import CheckoutStepTwo from '@/components/checkout/CheckoutStepTwo';
import CheckoutStepFinal from '@/components/checkout/CheckoutStepFinal';
import { useSearchParams } from 'next/navigation';
import { ICart, useCart } from '@/hooks/useCart';
import { useProducts } from '@/hooks/useProduct';
import { useCartStore } from '@/store/useCartStore';

export default function Checkout() {
  const [step, setStep] = useState(0)
  const params = useSearchParams();
  const slug = params.get('slug') as string;

  const {listCart} = useCartStore();
  const { data: productData } = useProducts().getProductBySlug(slug,{ enabled: !!slug });

  const list = slug ? (productData ? [{
    id: "1",
    product: {
      ...productData
    }
  }] as ICart[] : undefined) : listCart ;

  const renderStep = () => {
    switch (step) {
      case 0:
        return list && <CheckoutStepOne setStep={setStep} cartData={list}/>
      case 1:
        return list && <CheckoutStepTwo setStep={setStep} cartData={list}/>
      default:
        return list && <CheckoutStepFinal cartData={list}/>
    }
  }

  return(
    <div className="mt-[100px] w-full">{renderStep()}</div>
  )
}
