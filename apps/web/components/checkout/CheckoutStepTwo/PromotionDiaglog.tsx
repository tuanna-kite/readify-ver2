import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { usePayment } from '@/hooks/usePayment';
import _ from 'lodash';

export default function PromotionDialog({setSelectedVoucher, selectedVoucher, open, setOpen}: any) {
  const [promoCode, setPromoCode] = useState("");
  const {data: voucherData, refetch} = usePayment().getPromotions({
    code: promoCode,
  });
  const [value, setValue] = useState<any>({})

  const debounceSearch = _.debounce((value: string) => {
    setPromoCode(value);
  }, 500);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    debounceSearch(e.target.value);
  };

  const handleApply = () => {
    setSelectedVoucher(value);
    setOpen(false);
  };

  const handleCancel = () => {
    setSelectedVoucher(null);
    setPromoCode("");
    setOpen(false);
  };
  return (
    <Dialog  open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-[30px] text-sm">
          Chọn mã
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[440px] lg:w-[612px]">
        <DialogHeader>
          <DialogTitle>Mã khuyến mại</DialogTitle>
        </DialogHeader>

        <div className="">
          <div className="relative mb-4">
            <input
              type="text"
              placeholder="Nhập mã khuyến mãi"
              className="w-full p-2.5 pr-24 border border-zinc-300 rounded-md"
              onChange={handleSearchChange}
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1.5 text-white bg-green-600 rounded-md text-sm">
              Áp dụng
            </button>
          </div>

          <h3 className="font-medium mb-2">Mã giảm giá có sẵn</h3>
          <p className="text-gray-600 text-sm mb-4">
            Chọn một phiếu giảm giá từ danh sách dưới đây và áp dụng cho đơn
            hàng của bạn.
          </p>
          <div className="space-y-3">
            {voucherData?.map((voucher) => (
              <div
                key={voucher?.id}
                className="flex items-center border-zinc-300 justify-between p-4 border rounded-lg"
                onClick={() => {
                  setValue({
                    id: voucher?.id,
                    value: voucher?.value,
                    type: voucher?.type,
                    name: voucher?.name
                  })
                }}
              >
                <div>
                  <div className="font-medium">
                    {voucher?.name}, đơn hàng tối thiểu{" "}
                    {voucher?.minimumOrderAmount || 0}đ
                  </div>
                </div>
                <input
                  type="radio"
                  checked={value?.id === voucher?.id}
                  onChange={() => {
                    setValue({
                      id: voucher?.id,
                      value: voucher?.value,
                      type: voucher?.type,
                      name: voucher?.name
                    })
                  }}
                  className="w-5 h-5"
                />
              </div>
            ))}
          </div>

          <div className="text-sm text-gray-600 mt-4">
            {value ? 1 : 0} Voucher đã được chọn
          </div>

          <div className="flex gap-3 mt-4">
            <button
              className="cursor-pointer font-semibold flex-1 py-3 border-primary-light text-primary border rounded-md text-center"
              onClick={handleCancel}
            >
              Hủy
            </button>
            <button
              className="cursor-pointer font-semibold flex-1 py-3 bg-[#CD9B69] text-white rounded-md text-center"
              onClick={handleApply}
            >
              Áp dụng
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}