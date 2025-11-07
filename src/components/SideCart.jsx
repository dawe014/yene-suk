import React from "react";
import { useCart } from "../context/CartContext";
import { X, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
const SideCart = () => {
  const { isCartOpen, closeCart, cartItems, removeFromCart } = useCart();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 z-40"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col"
          >
            <header className="flex justify-between items-center p-6 border-b">
              <h2 className="font-display text-2xl font-bold">Your Cart</h2>
              <button
                onClick={closeCart}
                className="p-2 hover:bg-neutral-100 rounded-full"
              >
                <X />
              </button>
            </header>

            <div className="flex-grow p-6 overflow-y-auto">
              {cartItems.length === 0 ? (
                <p className="text-center text-neutral-500">
                  Your cart is empty.
                </p>
              ) : (
                <ul className="divide-y divide-neutral-200">
                  {cartItems.map((item) => (
                    <li key={item.id} className="flex py-4 gap-4">
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-grow">
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-neutral-500">
                          {item.seller}
                        </p>
                        <p className="font-bold text-primary mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-neutral-400 hover:text-red-500"
                      >
                        <Trash2 size={20} />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <footer className="p-6 border-t bg-neutral-50">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-lg">Subtotal</span>
                <span className="font-display font-bold text-2xl">
                  ${total.toFixed(2)}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="block text-center w-full py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark"
              >
                Proceed to Checkout
              </Link>
            </footer>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideCart;
