import React, { useState, useEffect } from "react";
import { orders as allOrders } from "../../data/orders";
import { FileDown, ListFilter } from "lucide-react";

const getStatusChipClass = (status) => {
  switch (status) {
    case "Delivered":
      return "bg-green-100 text-green-700";
    case "Pending":
      return "bg-yellow-100 text-yellow-700";
    case "Shipped":
      return "bg-blue-100 text-blue-700";
    case "Cancelled":
      return "bg-red-100 text-red-700";
    default:
      return "bg-neutral-100 text-neutral-700";
  }
};

const OrdersPage = () => {
  const [filteredOrders, setFilteredOrders] = useState(allOrders);
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    if (statusFilter === "All") {
      setFilteredOrders(allOrders);
    } else {
      const result = allOrders.filter((order) => order.status === statusFilter);
      setFilteredOrders(result);
    }
  }, [statusFilter]);

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-4xl font-bold text-neutral-800">
            Orders
          </h1>
          <p className="mt-2 text-neutral-600">
            Track and manage all customer orders.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-white text-neutral-700 font-semibold px-5 py-2 rounded-lg border border-neutral-300 hover:bg-neutral-100 transition-colors">
          <FileDown size={18} />
          Export Orders
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex justify-start">
        <div className="flex items-center gap-2">
          <ListFilter size={18} className="text-neutral-500" />
          <label
            htmlFor="status"
            className="text-sm font-medium text-neutral-600"
          >
            Filter by status:
          </label>
          <select
            id="status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border-gray-300 rounded-md shadow-sm focus:ring-primary/50 focus:border-primary"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Shipped</option>
            <option>Delivered</option>
            <option>Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow-sm border border-neutral-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Order ID
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Customer
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Date
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Total
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-neutral-200 last:border-0 hover:bg-neutral-50/50"
                >
                  <td className="p-4 font-mono text-sm text-primary">
                    {order.id}
                  </td>
                  <td className="p-4 text-sm text-neutral-700">
                    {order.customer}
                  </td>
                  <td className="p-4 text-sm text-neutral-500">{order.date}</td>
                  <td className="p-4 text-sm font-semibold text-neutral-800">
                    ${order.total.toFixed(2)}
                  </td>
                  <td className="p-4">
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
    </div>
  );
};

export default OrdersPage;
