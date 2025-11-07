import React from "react";

// Mock data for recent orders
const mockOrders = [
  {
    id: "ORD-001",
    customer: "Abebe Bikila",
    date: "2025-11-06",
    total: "$45.00",
    status: "Delivered",
  },
  {
    id: "ORD-002",
    customer: "Tirunesh Dibaba",
    date: "2025-11-06",
    total: "$15.50",
    status: "Pending",
  },
  {
    id: "ORD-003",
    customer: "Haile Gebrselassie",
    date: "2025-11-05",
    total: "$85.00",
    status: "Delivered",
  },
  {
    id: "ORD-004",
    customer: "Kenenisa Bekele",
    date: "2025-11-04",
    total: "$30.00",
    status: "Shipped",
  },
];

const getStatusChipClass = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-neutral-100 text-neutral-700";
  }
};

const RecentOrders = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200/80 mt-8">
      <h3 className="font-display text-xl font-semibold text-neutral-800 mb-4">
        Recent Orders
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50">
              <th className="p-3 text-sm font-semibold text-neutral-600">
                Order ID
              </th>
              <th className="p-3 text-sm font-semibold text-neutral-600">
                Customer
              </th>
              <th className="p-3 text-sm font-semibold text-neutral-600">
                Date
              </th>
              <th className="p-3 text-sm font-semibold text-neutral-600">
                Total
              </th>
              <th className="p-3 text-sm font-semibold text-neutral-600">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {mockOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-neutral-200 last:border-0 hover:bg-neutral-50/50"
              >
                <td className="p-3 font-mono text-sm text-primary">
                  {order.id}
                </td>
                <td className="p-3 text-sm text-neutral-700">
                  {order.customer}
                </td>
                <td className="p-3 text-sm text-neutral-500">{order.date}</td>
                <td className="p-3 text-sm font-semibold text-neutral-800">
                  {order.total}
                </td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusChipClass(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentOrders;
