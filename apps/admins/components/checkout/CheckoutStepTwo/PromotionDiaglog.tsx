import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";

export default function PromotionDialog() {
  const [selectedVoucher, setSelectedVoucher] = useState<number | null>(null);
  const [promoCode, setPromoCode] = useState("");

  const vouchers = [
    {
      id: 1,
      discount: "10%",
      minOrder: "199k",
      expiry: "31/12/2025",
      used: "89%",
    },
    {
      id: 2,
      discount: "10%",
      minOrder: "199k",
      expiry: "31/12/2025",
      used: "89%",
    },
    {
      id: 3,
      discount: "10%",
      minOrder: "199k",
      expiry: "31/12/2025",
      used: "89%",
    },
  ];

  const handleApply = () => {
    // Xử lý logic áp dụng mã
  };

  const handleCancel = () => {
    setSelectedVoucher(null);
    setPromoCode("");
  };
  return (
    <Dialog>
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
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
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
            {vouchers.map((voucher) => (
              <div
                key={voucher.id}
                className="flex items-center border-zinc-300 justify-between p-4 border rounded-lg"
                onClick={() => setSelectedVoucher(voucher.id)}
              >
                <div>
                  <div className="font-medium">
                    Giảm {voucher.discount}, đơn hàng tối thiểu{" "}
                    {voucher.minOrder}
                  </div>
                  <div className="text-sm text-gray-600">
                    Ngày hết hạn: {voucher.expiry}. Đã dùng {voucher.used}
                  </div>
                </div>
                <input
                  type="radio"
                  checked={selectedVoucher === voucher.id}
                  onChange={() => setSelectedVoucher(voucher.id)}
                  className="w-5 h-5"
                />
              </div>
            ))}
          </div>

          <div className="text-sm text-gray-600 mt-4">
            {selectedVoucher
              ? "1 Voucher đã được chọn"
              : "0 Voucher đã được chọn"}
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