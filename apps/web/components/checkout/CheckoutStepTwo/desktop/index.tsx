import React, { Dispatch, SetStateAction } from 'react';
import IconVoucher from '@/components/icons/IconVoucher';
import { Button } from '@/components/ui/button';
import ExpandItem from '@/components/checkout/CheckoutStepTwo/expand-item';

export const dataBook = [
  {
    id: "#RDF-00003",
    image: "/images/books/book2.jpeg",
    title: "Book name",
    amount: "99.000₫",
    price: "99.000₫",
    oldPrice: "199.000₫",
  },
  {
    id: "#RDF-00002",
    image: "/images/books/book2.jpeg",
    title: "Book name",
    amount: "99.000₫",
    price: "99.000₫",
    oldPrice: "199.000₫",
  },
];

interface ICheckoutStepTwoDesktopProps {
  setStep: Dispatch<SetStateAction<number>>
}

export default function CheckoutStepTwoDesktop({setStep}: ICheckoutStepTwoDesktopProps) {
  return (
    <div className="flex gap-[40px] w-full px-[5%] mb-[100px]">
      <div className="w-[75%] h-max">
        <div className="w-full h-max bg-gray-100 rounded-lg p-[24px] mb-5">
          <div className="text-2xl font-semibold mb-[12px]">Chi tiết đơn hàng</div>
          <div>
            {dataBook.map(it => (
              <div key={it.id} className="flex justify-between items-center mb-2">
                <div className="flex gap-2 items-center font-semibold">
                  <img
                    src={it.image}
                    alt={it.id}
                    className="w-[60px] h-[90px] object-cover rounded-lg shadow-md"
                  />
                  <div className="text-sm">{it.title}</div>
                </div>
                <div className="py-3 px-4 font-semibold text-[#27272A] text-sm">{it.amount}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full h-max bg-gray-100 rounded-lg p-[24px]">
          <div className="text-2xl font-semibold mb-[24px]">Chọn phương thức thanh toán</div>
          <ExpandItem />
        </div>
      </div>
      <div>
        <div className="bg-[#F4F4F5] p-[24px] flex justify-between rounded-xl">
          <div className="flex gap-2 items-center">
            <IconVoucher />
            <div>
              <div className="text-lg font-semibold">Voucher</div>
              <div className="text-sm font-normal text-[#71717B]">Chọn mã áp dụng ưu đãi</div>
            </div>
          </div>
          <Button variant="outline" className="h-[30px] text-sm">Chọn mã</Button>
        </div>
        <div className="mt-6 pt-4 bg-[#F4F4F5] p-[24px] rounded-xl text-sm">
          <h3 className="font-bold text-lg">Thông tin thanh toán</h3>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Thông tin thanh toán</span>
            <span>1 sản phẩm</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền hàng</span>
            <span>398.000đ</span>
          </div>
          <div className="flex justify-between my-2 border-b border-[#E4E4E7] py-[10px]">
            <span className="text-[#71717B]">Voucher</span>
            <span>198.000đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền</span>
            <span className="text-[#FF6900] font-semibold">198.000đ</span>
          </div>
          <div className="flex flex-col mt-[16px]">
            <Button className="text-white px-4 py-2 rounded-lg" onClick={() => setStep(2)}>
              Đã chuyển khoản
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
