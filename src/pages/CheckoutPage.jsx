import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderSummary from "../components/checkout/OrderSummary";
import { MapPin, Truck, Package, CreditCard } from "lucide-react";
import { useCart } from "../context/CartContext";

// Mock store info, assuming all items are from one store for simplicity
const storeLocation = "Bole, Addis Ababa, Ethiopia";

const CheckoutPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment
  const { cartItems } = useCart();
  const [shippingMethod, setShippingMethod] = useState("Delivery");
  const [shippingCost, setShippingCost] = useState(5.0); // Default shipping cost
  const [address, setAddress] = useState({ name: "", street: "", city: "" });

  // --- TAX CALCULATION LOGIC ---
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const VAT_RATE = 0.15; // Assume a 15% VAT rate
  const taxAmount = subtotal * VAT_RATE;

  const handleGetLocation = () => {
    // Mock function to simulate getting user's location
    alert("Getting your location...");
    setAddress({ name: "Abebe B.", street: "22 Mazoria", city: "Addis Ababa" });
  };

  const handlePlaceOrder = () => {
    alert("Thank you for your order! Your order has been placed successfully.");
    // In a real app, you would clear the cart here.
    navigate("/");
  };

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-display text-4xl font-extrabold text-neutral-800 text-center mb-12">
          Checkout
        </h1>
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Side: Steps */}
          <div className="flex-grow">
            {/* Step 1: Delivery Method & Address */}
            {step === 1 && (
              <div className="p-6 bg-white rounded-lg border border-neutral-200/80">
                <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-3">
                  <Truck /> Shipping Information
                </h2>
                {/* Method Selection */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <label
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      shippingMethod === "Delivery"
                        ? "border-primary bg-primary/10"
                        : "border-neutral-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value="Delivery"
                      checked={shippingMethod === "Delivery"}
                      onChange={(e) => {
                        setShippingMethod(e.target.value);
                        setShippingCost(5.0);
                      }}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-3">
                      <Truck size={20} />{" "}
                      <span className="font-semibold">Delivery</span>
                    </div>
                  </label>
                  <label
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      shippingMethod === "Pickup"
                        ? "border-primary bg-primary/10"
                        : "border-neutral-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value="Pickup"
                      checked={shippingMethod === "Pickup"}
                      onChange={(e) => {
                        setShippingMethod(e.target.value);
                        setShippingCost(0);
                      }}
                      className="sr-only"
                    />
                    <div className="flex items-center gap-3">
                      <Package size={20} />{" "}
                      <span className="font-semibold">Pickup</span>
                    </div>
                  </label>
                </div>

                {/* Conditional Form */}
                {shippingMethod === "Delivery" ? (
                  <div className="space-y-4">
                    <button
                      onClick={handleGetLocation}
                      className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark"
                    >
                      <MapPin size={16} /> Use my current location
                    </button>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={address.name}
                      onChange={(e) =>
                        setAddress({ ...address, name: e.target.value })
                      }
                      className="w-full border-gray-300 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      value={address.street}
                      onChange={(e) =>
                        setAddress({ ...address, street: e.target.value })
                      }
                      className="w-full border-gray-300 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={address.city}
                      onChange={(e) =>
                        setAddress({ ...address, city: e.target.value })
                      }
                      className="w-full border-gray-300 rounded-md"
                    />
                  </div>
                ) : (
                  <div className="p-4 bg-neutral-100 rounded-md">
                    <p className="font-semibold">Pickup Location:</p>
                    <p className="text-neutral-600">{storeLocation}</p>
                    <p className="text-sm text-neutral-500 mt-2">
                      You will receive an email when your order is ready for
                      pickup.
                    </p>
                  </div>
                )}

                {/* Shipping Options - This would be more complex in a real app */}
                {shippingMethod === "Delivery" && (
                  <div className="mt-6">
                    <h3 className="font-semibold mb-2">Delivery Options</h3>
                    <div className="space-y-2">
                      <label className="p-3 border rounded-lg flex justify-between items-center">
                        <>
                          <span>Standard Delivery (3-5 days)</span>{" "}
                          <strong>$5.00</strong>
                        </>{" "}
                        <input
                          type="radio"
                          name="delivery_option"
                          defaultChecked
                        />
                      </label>
                      <label className="p-3 border rounded-lg flex justify-between items-center">
                        <>
                          <span>Free Delivery (Special Offer)</span>{" "}
                          <strong>$0.00</strong>
                        </>{" "}
                        <input
                          type="radio"
                          name="delivery_option"
                          onChange={() => setShippingCost(0)}
                        />
                      </label>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => setStep(2)}
                  className="mt-8 w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step 2: Payment */}
            {step === 2 && (
              <div className="p-6 bg-white rounded-lg border border-neutral-200/80">
                <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-3">
                  <CreditCard /> Payment Details
                </h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Name on Card"
                    className="w-full border-gray-300 rounded-md"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="MM / YY"
                      className="w-full border-gray-300 rounded-md"
                    />
                    <input
                      type="text"
                      placeholder="CVC"
                      className="w-full border-gray-300 rounded-md"
                    />
                  </div>
                </div>
                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="font-semibold text-primary hover:text-primary-dark"
                  >
                    &larr; Back to Shipping
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Order Summary */}
          <OrderSummary shippingCost={shippingCost} taxAmount={taxAmount} />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
