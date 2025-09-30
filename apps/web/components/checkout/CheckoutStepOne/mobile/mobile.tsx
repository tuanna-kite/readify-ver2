import IconVoucher from "@/components/icons/IconVoucher";
import { Button } from "@/components/ui/button";
import React, { Dispatch, SetStateAction, useMemo, useState } from 'react';
import IconTrash from "@/components/icons/IconTrash";
import { IProduct } from "@/hooks/useProduct";
import { ICart, useCart } from '@/hooks/useCart';
import { useRouter, useSearchParams } from 'next/navigation';
import { Routes } from "@/lib/routes/routes";
import ImageBook from "@/components/common/ImageBook";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatCurrency } from "@/ultils";
import { useOrders } from '@/hooks/useOrders';
import { useCartStore } from '@/store/useCartStore';
import PromotionDialog from '@/components/checkout/CheckoutStepTwo/PromotionDiaglog';

interface ICheckoutStepOneMobileProps {
  setStep: Dispatch<SetStateAction<number>>;
  cartData?: ICart[];
}

export default function CheckoutStepOneMobile({
  setStep,
  cartData,
}: ICheckoutStepOneMobileProps) {
  const { deleteCart } = useCart();
  const { ordersMutation } = useOrders();
  const {setQrCodeUrl} = useCartStore();
  const params = useSearchParams();
  const slug = params.get('slug') as string;
  const router = useRouter();
  const [selectedVoucher, setSelectedVoucher] = useState<any | null>(null);
  const [open, setOpen] = useState(false);


  const handleNavigateToHome = () => {
    router.push(Routes.home);
  };

  const handleDeleteItem = (id: string) => {
    deleteCart.mutate(id, {
      onSuccess: () => {
        // refetch();
        console.log("deleteCart---", deleteCart);
      },
      onError: (error) => {
        console.error("Error deleting item:", error);
      },
    });
  };

  const handleOrder = () => {
    const orderData = cartData?.map((item) => ({
      referenceId: item?.product?.id,
      type: "product",
    }));

    ordersMutation.mutate({
      items: orderData || [],
      isCart: !slug,
      promotionIds: selectedVoucher ? [selectedVoucher.id] : []
    }, {
      onSuccess: (res) => {
        console.log("Order placed successfully:", res);
        setQrCodeUrl(res?.payment?.qrCodeUrl);
        setStep(1)
      },
      onError: (error) => {
        console.error("Error placing order:", error);
        setQrCodeUrl('');

      },
    });
  }

  const totalPrice = useMemo(() => {
    return cartData?.reduce((total, item) => {
      return total + item?.product.price;
    }, 0);
  }, [cartData]);

  const voucher = useMemo(() => {
    if (selectedVoucher?.type === 'PERCENTAGE' && totalPrice) {
      return totalPrice * selectedVoucher.value / 100;
    }
  }, [totalPrice, selectedVoucher])

  const totalSale = useMemo(() => {
    if (voucher && totalPrice) {
      return totalPrice - voucher
    }
    return totalPrice;
  }, [voucher, totalPrice])

  return (
    <div className="w-full px-[24px]">
      <div className="mb-[20px] rounded-xl bg-[#F4F4F5]">
        {cartData?.map((transaction, index) => (
          <div
            key={index}
            className={`flex justify-between items-center ${index !== 0 && "border-t border-t-[#E4E4E7]"}`}
          >
            <div className="py-3 px-4 text-sm">
              <div className="flex gap-[20px] items-center font-semibold">
                <ImageBook url={transaction?.product?.thumbnail} />
                <div className="space-y-2">
                  <div>{transaction?.product?.name}</div>
                  <div className="px-3 py-1 rounded-md w-max border-[#00A63E14] text-[#00A63E] bg-[#00A63E14]">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="text-sm truncate max-w-[200px]">
                            {transaction?.product?.series?.name}
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{transaction?.product?.series?.name}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  </div>
                  <div className="font-semibold text-sm flex gap-2 text-[#FF6900]">
                    <div className="font-normal text-[#71717B] line-through">
                      {formatCurrency(transaction?.product?.originalPrice)}
                    </div>
                    <div>{formatCurrency(transaction?.product?.price)}</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="py-3 px-4">
              <button
                className="cursor-pointer text-gray-500 hover:text-gray-700"
                onClick={() => handleDeleteItem(transaction.id)}
              >
                <IconTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div>
        <div className="bg-[#F4F4F5] p-[24px] flex justify-between rounded-xl">
          <div className="flex gap-2 items-center">
            <IconVoucher />
            <div>
              <div className="text-lg font-semibold">Voucher</div>
              <div className="text-sm font-normal text-[#71717B]">
                Chọn mã áp dụng ưu đãi
              </div>
            </div>
          </div>
          <PromotionDialog open={open} setOpen={setOpen} setSelectedVoucher={setSelectedVoucher} selectedVoucher={selectedVoucher}/>
        </div>
        <div className="mt-6 pt-4 bg-[#F4F4F5] p-[24px] rounded-xl text-sm">
          <h3 className="font-bold text-lg">Thông tin thanh toán</h3>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Thông tin thanh toán</span>
            <span>{cartData?.length} sản phẩm</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Đơn giá</span>
            <span>{formatCurrency(totalPrice)}đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Giảm giá</span>
            <span>{formatCurrency(voucher)}đ</span>
          </div>
          <div className="flex justify-between mt-[12px]">
            <span className="text-[#71717B]">Voucher</span>
            <span>{selectedVoucher?.name}</span>
          </div>
          <div className="flex justify-between my-2 border-t border-b border-[#E4E4E7] py-[10px]">
            <span className="text-[#71717B]">Tiết kiệm</span>
            <span>{formatCurrency(voucher)}đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền</span>
            <span>{formatCurrency(totalPrice)}đ</span>
          </div>
          <div className="flex flex-col mt-[16px]">
            <Button
              className="text-white px-4 py-2 rounded-lg"
              onClick={handleOrder}
            >
              Đến thanh toán
            </Button>
            <button
              className="text-black underline mt-4"
              onClick={handleNavigateToHome}
            >
              Tiếp tục mua hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
