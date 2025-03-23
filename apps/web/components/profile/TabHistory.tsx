import { Eye } from "lucide-react";

export default function TabHistory() {
  const transactions = [
    {
      id: "#RDF-00003",
      date: "28/02/2024",
      time: "10:00 AM",
      method: "Quét QR CODE",
      amount: "99.000₫",
      status: "Chờ thanh toán",
      statusColor: "bg-yellow-100 text-yellow-600",
    },
    {
      id: "#RDF-00002",
      date: "28/02/2024",
      time: "10:00 AM",
      method: "Quét QR CODE",
      amount: "99.000₫",
      status: "Hoàn thành",
      statusColor: "bg-green-100 text-green-600",
    },
    {
      id: "#RDF-00001",
      date: "28/02/2024",
      time: "10:00 AM",
      method: "Quét QR CODE",
      amount: "99.000₫",
      status: "Hoàn thành",
      statusColor: "bg-green-100 text-green-600",
    },
  ];

  return (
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
            <th className="py-3 px-4 text-right">Hành động</th>
          </tr>
          </thead>
          <tbody className="mt-8">
          {transactions.map((transaction, index) => (
            <tr
              key={transaction.id}
              className={`${index === 0 ? "border-t-[8px] border-white bg-[#F4F4F5]" : "border-t bg-[#F4F4F5] border-[#E4E4E7]"}`}
            >
              <td className="py-3 px-4 text-sm">
                <div className="size-max">
                  {transaction.id}
                </div>
              </td>
              <td className="py-3 px-4 font-semibold text-sm">
                <div>
                  <div>
                    {transaction.date}
                  </div>
                  <div className="font-normal text-[#71717B]">
                    {transaction.time}
                  </div>
                </div>
              </td>
              <td className="py-3 px-4 text-sm">
                <div className="size-max">
                  {transaction.method}
                </div>
              </td>
              <td className="py-3 px-4 font-semibold text-[#FF6900] text-sm">{transaction.amount}</td>
              <td className="py-3 px-4 size-fit text-sm">
                  <div className={`px-3 py-1 size-max rounded-lg text-sm font-medium ${transaction.statusColor}`}>
                    {transaction.status}
                  </div>
              </td>
              <td className="py-3 px-4 text-right">
                <button className="text-gray-500 hover:text-gray-700">
                  <Eye className="w-5 h-5" />
                </button>
              </td>
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
