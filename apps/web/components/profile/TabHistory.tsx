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
    <div className="max-w-4xl mt-8">
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead>
          <tr className="bg-gray-100 text-left">
            <th className="py-3 px-4">Mã đơn hàng</th>
            <th className="py-3 px-4">Thời gian</th>
            <th className="py-3 px-4">Phương thức thanh toán</th>
            <th className="py-3 px-4">Thành tiền</th>
            <th className="py-3 px-4">Trạng thái</th>
            <th className="py-3 px-4 text-right">Hành động</th>
          </tr>
          </thead>
          <tbody>
          {transactions.map((transaction, index) => (
            <tr
              key={transaction.id}
              className={`border-t ${index === 0 ? "border-purple-400" : ""}`}
            >
              <td className="py-3 px-4">{transaction.id}</td>
              <td className="py-3 px-4 font-semibold">
                {transaction.date} <br /> {transaction.time}
              </td>
              <td className="py-3 px-4">{transaction.method}</td>
              <td className="py-3 px-4 font-semibold text-red-600">{transaction.amount}</td>
              <td className="py-3 px-4">
                  <span className={`px-3 py-1 rounded-lg text-sm font-medium ${transaction.statusColor}`}>
                    {transaction.status}
                  </span>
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
