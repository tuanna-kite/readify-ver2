import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { Dispatch, SetStateAction } from 'react';
import IconTrash from '@/components/icons/IconTrash';
import IconVoucher from '@/components/icons/IconVoucher';
import { Button } from '@/components/ui/button';

interface ICheckoutStepOneDesktopProps {
  setStep: Dispatch<SetStateAction<number>>
}

export const transactions = [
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
  {
    id: "#RDF-00001",
    image: "/images/books/book2.jpeg",
    title: "Book name",
    amount: "99.000₫",
    price: "99.000₫",
    oldPrice: "199.000₫",
  },
];

export default function CheckoutStepOneDesktop({setStep}: ICheckoutStepOneDesktopProps) {
  return (
    <div className="flex gap-[40px] w-full px-[5%]">
      <div className="w-[75%]">
        <div className="w-full">
          <div className="rounded-lg w-full">
            <table className="w-full border-collapse rounded">
              <thead>
              <tr className="bg-gray-100 text-left text-[#71717B] text-sm">
                <th className="py-3 px-4">Sản phẩm</th>
                <th className="py-3 px-4">Phân loại</th>
                <th className="py-3 px-4">Đơn giá</th>
                <th className="py-3 px-4">Thành tiền</th>
                <th className="py-3 px-4 text-right">Hành động</th>
              </tr>
              </thead>
              <tbody className="mt-8">
              {transactions.map((transaction, index) => (
                <tr
                  key={transaction.id}
                  className={`${index === 0 ? 'border-t-[8px] border-white bg-[#F4F4F5]' : 'border-t bg-[#F4F4F5] border-[#E4E4E7]'}`}
                >
                  <td className="py-3 px-4 text-sm">
                    <div className="flex gap-[20px] items-center font-semibold">
                      <img
                        src={transaction.image}
                        alt={transaction.id}
                        className="w-[60px] h-[90px] object-cover rounded-lg shadow-md"
                      />
                      <div>{transaction.title}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <Select defaultValue="hanoi">
                      <SelectTrigger className="h-[24px] w-max border-[#00A63E14] text-[#00A63E] bg-[#00A63E14]">
                        <SelectValue defaultValue="hanoi" />
                      </SelectTrigger>
                      <SelectContent className="bg-white" defaultValue='hanoi'>
                        <SelectItem value="hanoi">Tập 1</SelectItem>
                        <SelectItem value="hochiminh">Tập 2</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <div>
                      <div>
                        {transaction.price}
                      </div>
                      <div className="font-normal text-[#71717B] line-through">
                        {transaction.oldPrice}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#FF6900] text-sm">{transaction.amount}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-gray-500 hover:text-gray-700">
                      <IconTrash />
                    </button>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-8 overflow-x-auto">
          <div className="rounded-lg w-full min-w-[600px]">
            <table className="w-full border-collapse rounded-lg">
              <thead>
              <tr className="bg-gray-100 text-left text-[#71717B] text-sm">
                <th className="py-3 px-4">Combo</th>
                <th className="py-3 px-4"></th>
                <th className="py-3 px-4"></th>
                <th className="py-3 px-4"></th>
                <th className="py-3 px-4 text-right"></th>
              </tr>
              </thead>
              <tbody className="mt-8">
              {transactions.map((transaction, index) => (
                <tr
                  key={transaction.id}
                  className='border-t bg-[#F4F4F5] border-[#E4E4E7]'
                >
                  <td className="py-3 px-4 text-sm">
                    <div className="flex gap-[20px] items-center font-semibold">
                      <img
                        src={transaction.image}
                        alt={transaction.id}
                        className="w-[60px] h-[90px] object-cover rounded-lg shadow-md"
                      />
                      <div>{transaction.title}</div>
                    </div>
                  </td>
                  <td></td>
                  <td className="py-3 px-4 font-semibold text-sm">
                    <div>
                      <div>
                        {transaction.price}
                      </div>
                      <div className="font-normal text-[#71717B] line-through">
                        {transaction.oldPrice}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-[#FF6900] text-sm">{transaction.amount}</td>
                  <td className="py-3 px-4 text-right">
                    <button className="text-gray-500 hover:text-gray-700">
                      <IconTrash />
                    </button>
                  </td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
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
            <span className="text-[#71717B]">Đơn giá</span>
            <span>398.000đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Giảm giá</span>
            <span>-200.000đ</span>
          </div>
          <div className="flex justify-between mt-[12px]">
            <span className="text-[#71717B]">Voucher</span>
            <span>0đ</span>
          </div>
          <div className="flex justify-between my-2 border-t border-b border-[#E4E4E7] py-[10px]">
            <span className="text-[#71717B]">Tiết kiệm</span>
            <span>198.000đ</span>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[#71717B]">Tổng tiền</span>
            <span>198.000đ</span>
          </div>
          <div className="flex flex-col mt-[16px]">
            <Button className="text-white px-4 py-2 rounded-lg" onClick={() => setStep(1)}>
              Đến thanh toán
            </Button>
            <button className="text-black underline mt-4">
              Tiếp tục mua hàng
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
