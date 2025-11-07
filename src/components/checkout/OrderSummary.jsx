import React from "react";
import { useCart } from "../../context/CartContext";

const OrderSummary = ({ shippingCost = 0, taxAmount = 0 }) => {
  const { cartItems } = useCart();
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  // Update the total to include tax
  const total = subtotal + shippingCost + taxAmount;
  return (
    <aside className="w-full lg:w-96 bg-neutral-100 p-6 rounded-lg border border-neutral-200/80">
      <h2 className="font-display text-2xl font-bold mb-6">Order Summary</h2>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <img
              src={item.images[0]}
              alt={item.name}
              className="w-16 h-16 rounded-md object-cover"
            />
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-neutral-500">
                ${item.price.toFixed(2)}
              </p>
            </div>
            <p className="ml-auto font-semibold">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-neutral-300 space-y-2">
        <div className="flex justify-between text-neutral-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-neutral-600">
          <span>Shipping</span>
          <span>
            {shippingCost > 0 ? `$${shippingCost.toFixed(2)}` : "Free"}
          </span>
        </div>
        {/* --- ADDED TAX ROW --- */}
        <div className="flex justify-between text-neutral-600">
          <span>Tax (VAT)</span>
          <span>${taxAmount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-bold text-lg mt-2 pt-2 border-t border-neutral-300">
          {" "}
          {/* Added border */}
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </aside>
  );
};

export default OrderSummary;
