import { Eye } from "lucide-react";
import { IPayment, usePayment } from '@/hooks/usePayment';
import { IRequestParams } from "@/lib/apis/interfaces";
import moment from "moment";
import {
  formatCurrency,
  formatStatusPayment,
  renderColorStatusPayment,
} from "@/ultils";
import { useState } from 'react';
import { useOrders } from '@/hooks/useOrders';
import { DetailTransaction } from '@/components/profile/DetailTransaction';

export default function TabHistory() {
  const [orderId, setOrderId] = useState<string>('');

  const params: IRequestParams = {
    page: 1,
    limit: 10,
  };

  const { data, refetch } = usePayment().getPayment(params);
  const dataTransactions = data?.items || [];

  const { data: orderDetail } = useOrders().getOrderById(orderId, {
    enabled: !!orderId,
  });

  const handleBackToList = (refresh?: boolean) => {
    setOrderId('');
    if (refresh) {
      refetch();
    }
  }

  return (
    <div>
      {orderId ? (
        <DetailTransaction handleBackToList={handleBackToList} order={orderDetail}/>
      ) : (
        <div className="mt-8 overflow-x-auto">
          <div className="rounded-lg w-full min-w-[600px]">
            <table className="w-full border-collapse rounded">
              <thead>
              <tr className="bg-gray-100 text-left text-[#71717B] text-sm">
                <th className="py-3 px-4 rounded-bl-lg">Mã đơn hàng</th>
                <th className="py-3 px-4">Thời gian</th>
                <th className="py-3 px-4">Phương thức thanh toán</th>
                <th className="py-3 px-4">Thành tiền</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-right"></th>
              </tr>
              </thead>
              <tbody className="mt-8">
              {dataTransactions?.map((transaction, index) => (
                <tr
                  key={index}
                  className={`${index === 0 ? "border-t-[8px] border-white bg-[#F4F4F5]" : "border-t bg-[#F4F4F5] border-[#E4E4E7]"}`}
                >
                  <td className="py-3 px-4 text-sm">
                    <div className="size-max">#{transaction.order?.code}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <div>
                      <div>
                        {moment(transaction.createdAt).format("DD/MM/YYYY")}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm">
                    <div className="size-max">{transaction.provider}</div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#FF6900] text-sm">
                    {formatCurrency(Number(transaction.amount))}đ
                  </td>
                  <td className="py-3 px-4 size-fit text-sm">
                    <div
                      className={`px-3 py-1 size-max rounded-lg text-sm font-medium ${renderColorStatusPayment(transaction.order?.status)}`}
                    >
                      {formatStatusPayment(transaction.order?.status)}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => {
                      setOrderId(transaction?.orderId);
                    }} className="text-gray-500 cursor-pointer hover:text-gray-700">
                      <Eye className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
