import React from "react";
import { Link } from "react-router-dom";
import { PlusCircle, MoreVertical, Pencil, Trash2 } from "lucide-react";
import { myproducts } from "../../data/products"; // Using the full list for the demo

const getStatusChipClass = (status) => {
  switch (status) {
    case "Active":
      return "bg-green-100 text-green-700";
    case "Out of Stock":
      return "bg-yellow-100 text-yellow-700";
    default:
      return "bg-neutral-100 text-neutral-700";
  }
};

const MyProductsPage = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-4xl font-bold text-neutral-800">
            My Products
          </h1>
          <p className="mt-2 text-neutral-600">
            View, manage, and update your product listings.
          </p>
        </div>
        <Link
          to="/dashboard/add-product"
          className="flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2 rounded-lg hover:bg-primary-dark shadow-sm hover:shadow-md transition-all duration-300"
        >
          <PlusCircle size={20} />
          Add New Product
        </Link>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-sm border border-neutral-200/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-neutral-200 bg-neutral-50">
              <tr>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Product
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Stock
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Price
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600">
                  Status
                </th>
                <th className="p-4 text-sm font-semibold text-neutral-600 text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {myproducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-neutral-200 last:border-0 hover:bg-neutral-50/50"
                >
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div>
                        <p className="font-semibold text-neutral-800">
                          {product.name}
                        </p>
                        <p className="text-xs text-neutral-500">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-neutral-700">
                    {product.stock > 0 ? (
                      `${product.stock} units`
                    ) : (
                      <span className="text-red-500 font-semibold">None</span>
                    )}
                  </td>
                  <td className="p-4 text-sm font-semibold text-neutral-800">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusChipClass(
                        product.status
                      )}`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                      <button className="p-2 text-neutral-500 hover:text-primary rounded-full hover:bg-primary/10 transition-colors">
                        <Pencil size={16} />
                      </button>
                      <button className="p-2 text-neutral-500 hover:text-red-500 rounded-full hover:bg-red-500/10 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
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

export default MyProductsPage;
