import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // Using lucide-react for modern icons
import { Link } from "react-router-dom"; // Import Link for navigation
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const Header = () => {
  // State to manage mobile menu visibility
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toggleCart, cartCount } = useCart();

  // Change the navLinks array
  const navLinks = [
    { href: "/", text: "Home" },
    { href: "/marketplace", text: "Marketplace" },
    { href: "/stores", text: "Stores" }, // <-- ADD THIS LINE

    { href: "/dashboard", text: "For Sellers" }, // These can be updated later
    { href: "/trust-and-escrow", text: "Trust & Escrow" }, // <-- UPDATE THIS LINE
  ];

  // And update the rendering logic to use Link

  return (
    <header className="bg-neutral-100/80 backdrop-blur-md sticky top-0 z-50 border-b border-neutral-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.jpg" alt="Yene Suk Logo" className="w-16 h-16" />
              {/* <ShoppingBag className="w-7 h-7 text-primary" /> */}
              <span className="font-display text-2xl font-bold text-neutral-800">
                Yene Suk
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex md:items-center md:space-x-6 lg:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.text}
                to={link.href}
                className="font-sans text-neutral-600 hover:text-primary transition-colors duration-300"
              >
                {link.text}
              </Link>
            ))}
          </nav>
          <button
            onClick={toggleCart}
            className="relative p-2 hover:bg-neutral-200 rounded-full transition-colors"
          >
            <ShoppingBag className="text-neutral-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-white text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/login"
              className="font-sans text-neutral-600 hover:text-primary transition-colors duration-300"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="font-sans bg-primary text-white px-5 py-2 rounded-lg font-semibold hover:bg-primary-dark shadow-sm hover:shadow-md transition-all duration-300"
            >
              Register
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-neutral-100 border-t border-neutral-200">
          <nav className="px-4 pt-2 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.text}
                to={link.href}
                className="font-sans text-neutral-600 hover:text-primary transition-colors duration-300"
              >
                {link.text}
              </Link>
            ))}
          </nav>
          <button onClick={toggleCart} className="relative p-2">
            <ShoppingBag className="text-neutral-700" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-white text-xs font-bold">
                {cartCount}
              </span>
            )}
          </button>
          <div className="px-4 py-4 border-t border-neutral-200 space-y-3">
            <a
              href="#"
              className="w-full block text-center font-sans bg-primary text-white px-5 py-2 rounded-lg font-semibold hover:bg-primary-dark shadow-sm hover:shadow-md transition-all duration-300"
            >
              Register
            </a>
            <a
              href="#"
              className="w-full block text-center font-sans text-neutral-600 hover:text-primary transition-colors duration-300"
            >
              Log In
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
