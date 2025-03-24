import { isMobile } from '@/ultils';
import CheckoutStepFinalMobile from '@/components/checkout/CheckoutStepFinal/mobile';
import CheckoutStepFinalDesktop from '@/components/checkout/CheckoutStepFinal/desktop';

export default function CheckoutStepFinal() {
  return isMobile() ? <CheckoutStepFinalMobile /> : <CheckoutStepFinalDesktop />
}
