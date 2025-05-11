import { Button } from '@/components/ui/button';
import React, { Dispatch, SetStateAction, useMemo } from 'react';
import IconVoucher from '@/components/icons/IconVoucher';
import ExpandItem from '@/components/checkout/CheckoutStepTwo/expand-item';
import { IProduct } from '@/hooks/useProduct';
import { formatCurrency } from '@/ultils';
import { ICart } from '@/hooks/useCart';
import { useCartStore } from '@/store/useCartStore';

interface ICheckoutStepTwoMobileProps {
  setStep: Dispatch<SetStateAction<number>>
  cartData?: ICart[];
}

export default function CheckoutStepTwoMobile({setStep, cartData}: ICheckoutStepTwoMobileProps) {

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
    <div className="w-full px-[24px] mb-[50px]">
      <div className="mb-[20px] rounded-xl bg-[#F4F4F5]">
        <div className="pt-[24px] pl-[24px] font-semibold text-lg">Chi tiết đơn hàng</div>
        {cartData?.map((transaction, index) => (
          <div
            key={index}
            className={`flex justify-between items-center`}
          >
            <div className="py-3 px-4 text-sm">
              <div className="flex gap-[20px] items-center font-semibold">
                <img
                  src={transaction?.product?.thumbnail}
                  alt={transaction?.product?.id}
                  className="w-[60px] h-[90px] object-cover rounded-lg shadow-md"
                />
                <div className="space-y-2">
                  <div>{transaction?.product?.name}</div>
                  <div className="text-sm font-normal text-[#71717B]">{transaction?.product?.series?.name}</div>
                  <div className="font-semibold text-sm flex gap-2 text-[#FF6900]">
                    <div>
                      {formatCurrency(transaction?.product?.price)}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="w-full h-max bg-gray-100 rounded-lg p-[24px] mb-3">
        <div className="text-2xl font-semibold mb-[24px]">Chọn phương thức thanh toán</div>
        <ExpandItem totalPrice={totalPrice}/>
      </div>
      {/*<div className="bg-[#F4F4F5] p-[24px] mt-6 flex justify-between rounded-xl">*/}
      {/*  <div className="flex gap-2 items-center">*/}
      {/*    <IconVoucher />*/}
      {/*    <div>*/}
      {/*      <div className="text-lg font-semibold">Voucher</div>*/}
      {/*      <div className="text-sm font-normal text-[#71717B]">Chọn mã áp dụng ưu đãi</div>*/}
      {/*    </div>*/}
      {/*  </div>*/}
      {/*  <Button variant="outline" className="h-[30px] text-sm">Chọn mã</Button>*/}
      {/*</div>*/}
      <div className="pt-4 bg-[#F4F4F5] p-[24px] rounded-xl text-sm">
        <h3 className="font-bold text-lg">Thông tin thanh toán</h3>
        <div className="flex justify-between mt-2">
          <span className="text-[#71717B]">Thông tin thanh toán</span>
          <span>{cartData?.length} sản phẩm</span>
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[#71717B]">Tổng tiền hàng</span>
          <span>{formatCurrency(totalPrice)}đ</span>
        </div>
        <div className="flex justify-between my-2 border-b border-[#E4E4E7] py-[10px]">
          <span className="text-[#71717B]">Voucher</span>
          <span>{formatCurrency(voucherSale)}đ</span>
        </div>
        <div className="flex justify-between mt-2">
          <span className="text-[#71717B]">Tổng tiền</span>
          <span className="text-[#FF6900] font-semibold">{formatCurrency(totalSale)}đ</span>
        </div>
        <div className="flex flex-col mt-[16px]">
          <Button className="text-white px-4 py-2 rounded-lg" onClick={() => setStep(2)}>
            Đã chuyển khoản
          </Button>
        </div>
      </div>
    </div>
  )
}
