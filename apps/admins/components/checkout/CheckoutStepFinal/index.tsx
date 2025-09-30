import { isMobile, isTablet } from "@/ultils";
import CheckoutStepFinalMobile from "@/components/checkout/CheckoutStepFinal/mobile";
import CheckoutStepFinalDesktop from "@/components/checkout/CheckoutStepFinal/desktop";
import { IProduct } from "@/hooks/useProduct";
import { ICart } from '@/hooks/useCart';

interface ICheckoutStepFinalProps {
  cartData?: ICart[];
}

export default function CheckoutStepFinal({
  cartData,
}: ICheckoutStepFinalProps) {
  return isMobile() || isTablet() ? (
    <CheckoutStepFinalMobile cartData={cartData} />
  ) : (
    <CheckoutStepFinalDesktop cartData={cartData} />
  );
}
