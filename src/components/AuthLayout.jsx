import React from "react";
import { Link, Outlet } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

const AuthLayout = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-100 p-4">
      {/* Logo linking back to home */}
      <div className="mb-8">
        <Link to="/" className="flex items-center gap-2">
          <ShoppingBag className="w-8 h-8 text-primary" />
          <span className="font-display text-3xl font-bold text-neutral-800">
            Yene Suk
          </span>
        </Link>
      </div>

      {/* Form Card will be rendered here */}
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
