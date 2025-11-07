import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Column 1: Brand & Socials */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-primary" />
              <span className="font-display text-2xl font-bold">Yene Suk</span>
            </Link>
            <p className="mt-4 text-neutral-400 max-w-xs">
              The future of Ethiopian commerce, built on trust and empowerment
              for local creators.
            </p>
            {/* Social Media Icons would go here */}
          </div>

          {/* Column 2: For Buyers */}
          <div>
            <h3 className="font-semibold tracking-wider uppercase">
              For Buyers
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/marketplace"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Marketplace
                </Link>
              </li>
              <li>
                <Link
                  to="/stores"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Find a Store
                </Link>
              </li>
              <li>
                <Link
                  to="/trust-and-escrow"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Trust & Safety
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  My Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For Sellers */}
          <div>
            <h3 className="font-semibold tracking-wider uppercase">
              For Sellers
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  to="/register"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Start Selling
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Seller Dashboard
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Seller Handbook
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div>
            <h3 className="font-semibold tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-700 text-center text-neutral-500 text-sm">
          <p>&copy; {currentYear} Yene Suk, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
