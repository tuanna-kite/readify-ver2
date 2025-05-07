import React from "react";
import {
  formatCurrency,
  formatStatusPayment,
  renderColorStatusPayment,
} from "@/ultils";
import { IOrderResponse, useOrders } from '@/hooks/useOrders';
import ImageBook from "@/components/common/ImageBook";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ArrowLeft2 } from "iconsax-react";
import moment from "moment";
import { useAuthStore } from "@/store/useAuthStore";
import { Button } from '@/components/ui/button';
import toast from 'react-hot-toast';

interface IDetailProps {
  order?: IOrderResponse;
  handleBackToList: (refresh?: boolean) => void;
}

export function DetailTransaction({ order, handleBackToList }: IDetailProps) {
  const { user } = useAuthStore();

  const {updateOrder} = useOrders()

  const handleUpdateOrder = () => {
    console.log("order?.id---", order?.id);
    updateOrder.mutate(
      {
        orderId: order?.id,
        data: {
          status: "CANCELLED",
          note: "",
          metadata: null,
        }}, {
        onSuccess: (res) => {
          toast.success("Huỷ đơn hàng thành công")
          handleBackToList(true);
        },
      }
    )
  }

  return (
    <div className="w-full">
      <div
        className="cursor-pointer flex items-center mb-3 gap-3"
        onClick={() => handleBackToList()}
      >
        <ArrowLeft2 size="20" color="#27272a" />
        <div className="text-text-primary">Trở lại</div>
      </div>
      <div className="flex lg:flex-row flex-col gap-3">
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Mã đơn hàng
            </div>
            <div className="text-text-primary font-semibold text-sm">
              #{order?.code}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Thời gian
            </div>
            <div className="text-text-primary font-semibold text-sm">
              {moment(order?.createdAt).format("DD/MM/YYYY HH:mm")}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Phương thức <br /> thanh toán
            </div>
            <div className="font-semibold text-[#00B8DB] bg-[#00B8DB14] p-2 rounded-lg">
              Quét QR CODE
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Trạng thái
            </div>
            <div
              className={`px-3 py-1 size-max rounded-lg text-sm font-medium ${renderColorStatusPayment(order?.status)}`}
            >
              {formatStatusPayment(order?.status)}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Trạng thái <br /> thanh toán
            </div>
            <div
              className={`px-3 py-1 size-max rounded-lg text-sm font-medium ${renderColorStatusPayment(order?.status)}`}
            >
              {formatStatusPayment(order?.status)}
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col gap-3">
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">Tên</div>
            <div className="text-text-primary font-semibold text-sm">
              {user?.username}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">
              Điện thoại
            </div>
            <div className="text-text-primary font-semibold text-sm">
              {user?.phone}
            </div>
          </div>
          <div className="flex gap-2">
            <div className="text-sm text-text-secondary w-[100px]">Email</div>
            <div className="text-text-primary font-semibold text-sm">
              {user?.email}
            </div>
          </div>
        </div>
      </div>
      <div className="my-6 text-text-primary text-2xl font-semibold">
        <div>Sản phẩm</div>
      </div>
      <div className="block lg:hidden">
        {order?.items?.map((tr, index) => (
            <div key={index} className="py-3 px-4 bg-zinc-100 rounded-xl flex gap-[20px] items-center font-semibold">
              <ImageBook url={tr?.product.thumbnail} />
              <div className="flex-1">{tr?.product.name}</div>
            </div>
        ))}
      </div>
      <div className="overflow-x-auto hidden lg:block">
        <div className="rounded-lg w-full min-w-[600px]">
          <table className="w-full border-collapse rounded">
            <thead>
              <tr className="bg-gray-100 text-left text-[#71717B] text-sm">
                <th className="py-3 px-4 rounded-bl-lg">#</th>
                <th className="py-3 px-4">Sản phẩm</th>
                <th className="py-3 px-4">Phân loại</th>
                <th className="py-3 px-4">Đơn giá</th>
                <th className="py-3 px-4">Thành tiền</th>
              </tr>
            </thead>
            <tbody className="mt-8">
              {order?.items?.map((tr, index) => (
                <tr
                  key={index}
                  className={`${index === 0 ? "border-t-[8px] border-white bg-[#F4F4F5]" : "border-t bg-[#F4F4F5] border-[#E4E4E7]"}`}
                >
                  <td className="py-3 px-4 text-sm">
                    <div className="items-center font-semibold">
                      {index + 1}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex gap-[20px] items-center font-semibold">
                      <ImageBook url={tr?.product.thumbnail} />
                      <div className="flex-1">{tr?.product.name}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <div className="px-3 py-1 rounded-md w-max border-[#00A63E14] text-[#00A63E] bg-[#00A63E14]">
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <div className="text-sm truncate max-w-[120px]">
                              {tr?.series?.name}
                            </div>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{tr?.series?.name}</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <div>
                      <div>{formatCurrency(Number(tr?.price))}đ</div>
                      <div className="font-normal text-[#71717B] line-through">
                        {formatCurrency(Number(tr?.originalPrice))}đ
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#FF6900] text-sm">
                    {formatCurrency(Number(tr?.price))}đ
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex items-center">
          <div className="text-sm text-text-secondary w-[100px]">
            Số sản phẩm
          </div>
          <div className="text-base                                                                                                                                          text-text-primary font-semibold">
            {order?.items?.length} sản phẩm
          </div>
        </div>
        <div className="flex items-center">
          <div className="text-sm text-text-secondary w-[100px]">
            Tổng số tiền
          </div>
          <div className="text-base                                                                                                                                          text-text-primary font-semibold">
            {formatCurrency(Number(order?.payment.amount))}đ
          </div>
        </div>
        <div className="flex items-center">
          <div className="text-sm text-text-secondary w-[100px]">Voucher</div>
          <div className="text-base                                                                                                                                          text-text-primary font-semibold">
            {order?.items?.length} sản phẩm
          </div>
        </div>
        <div className="flex items-center">
          <div className="text-sm text-text-secondary  w-[100px]">
            Tổng số tiền
          </div>
          <div className="text-base                                                                                                                                          text-text-primary font-semibold">
            {formatCurrency(Number(order?.payment.amount))}đ
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleUpdateOrder} variant="default" className="bg-red-500">Huỷ đơn hàng</Button>
      </div>
    </div>
  );
}