import React, { Dispatch, SetStateAction, useMemo } from "react";
import { Button } from "@/components/ui/button";
import ExpandItem from "@/components/checkout/CheckoutStepTwo/expand-item";
import ImageBook from "@/components/common/ImageBook";
import { formatCurrency } from "@/ultils";
import { ICart } from "@/hooks/useCart";
import { useCartStore } from '@/store/useCartStore';

interface ICheckoutStepTwoDesktopProps {
  setStep: Dispatch<SetStateAction<number>>;
  cartData?: ICart[];
}

export default function CheckoutStepTwoDesktop({
  setStep,
  cartData,
}: ICheckoutStepTwoDesktopProps) {

  const {voucher} = useCartStore();

  const totalPrice = useMemo(() => {
    return cartData?.reduce((total, item) => {
      return total + item?.product?.price;
    }, 0);
  }, [cartData]);

  const voucherSale = useMemo(() => {
    if (voucher?.type === 'PERCENTAGE' && totalPrice) {
      return totalPrice * voucher.value / 100;
    }
  }, [totalPrice, voucher])

  const totalSale = useMemo(() => {
    if (voucherSale && totalPrice) {
      return totalPrice - voucherSale
    }
    return totalPrice;
  }, [voucherSale, totalPrice])

  return (
    <div className="flex gap-[40px] w-full px-[5%] mb-[100px]">
      <div className="w-[75%] h-max">
        <div className="w-full h-max bg-gray-100 rounded-lg p-[24px] mb-5">
          <div className="text-2xl font-semibold mb-[12px]">
            Chi tiết đơn hàng
          </div>
          <div>
            {cartData?.map((it) => (
              <div
                key={it.id}
                className="flex justify-between items-center mb-2"
              >
                <div className="flex gap-2 items-center font-semibold">
                  <ImageBook url={it?.product?.thumbnail} />
                  <div className="text-sm">{it?.product?.name}</div>
                </div>
                <div className="py-3 px-4 font-semibold text-[#27272A] text-sm">
                  {formatCurrency(it?.product?.price)}đ
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-max bg-gray-100 rounded-lg p-[24px]">
          <div className="text-2xl font-semibold mb-[24px]">
            Chọn phương thức thanh toán
          </div>
          <ExpandItem totalPrice={totalPrice} />
        </div>
      </div>
      <div className="flex-1">
        {/*<div className="bg-[#F4F4F5] p-[24px] mb-6 flex justify-between rounded-xl">*/}
        {/*  <div className="flex gap-2 items-center">*/}
        {/*    <IconVoucher />*/}
        {/*    <div>*/}
        {/*      <div className="text-lg font-semibold">Voucher</div>*/}
        {/*      <div className="text-sm font-normal text-[#71717B]">Chọn mã áp dụng ưu đãi</div>*/}
        {/*    </div>*/}
        {/*  </div>*/}
        {/*  <PromotionDialog />*/}
        {/*</div>*/}
        <div className="pt-4 bg-[#F4F4F5] p-[24px] rounded-xl text-sm">
          <h3 className="font-bold text-lg">Thông tin thanh toán</h3>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Thông tin thanh toán</span>
            <span>{cartData?.length} sản phẩm</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền hàng</span>
            <span>{formatCurrency(totalPrice)}0đ</span>
          </div>
          <div className="flex justify-between my-2 border-b border-[#E4E4E7] py-[10px]">
            <span className="text-[#71717B]">Voucher</span>
            <span>{formatCurrency(voucherSale)}đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền</span>
            <span className="text-[#FF6900] font-semibold">
              {formatCurrency(totalSale)}đ
            </span>
          </div>
          <div className="flex flex-col mt-[16px]">
            <Button
              className="text-white px-4 py-2 rounded-lg"
              onClick={() => setStep(2)}
            >
              Đã chuyển khoản
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
