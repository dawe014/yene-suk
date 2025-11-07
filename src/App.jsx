import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import MarketplacePage from "./pages/MarketplacePage"; // We will create this content next
import DashboardLayout from "./components/dashboard/DashboardLayout";
import DashboardHomePage from "./pages/dashboard/DashboardHomePage";
import MainLayout from "./components/MainLayout"; // <-- Import MainLayout
import MyProductsPage from "./pages/dashboard/MyProductsPage";
import AddProductPage from "./pages/dashboard/AddProductPage";
import OrdersPage from "./pages/dashboard/OrdersPage";
import TrustAndEscrowPage from "./pages/TrustAndEscrowPage";
import { CartProvider } from "./context/CartContext"; // <-- IMPORT

import AuthLayout from "./components/AuthLayout";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import CreateStorePage from "./pages/CreateStorePage";
import PublicStorefrontPage from "./pages/PublicStorefrontPage";
import StoreDirectoryPage from "./pages/StoreDirectoryPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CheckoutPage from "./pages/CheckoutPage";
function App() {
  return (
    // The main div and Header are removed from here because the Dashboard has its own layout
    // We'll add logic to show/hide the main header later if needed
    <CartProvider>
      {" "}
      {/* <-- WRAPPER START */}
      <Routes>
        {/* Main Site Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="marketplace" element={<MarketplacePage />} />
          <Route path="product/:productId" element={<ProductDetailPage />} />
          <Route path="stores" element={<StoreDirectoryPage />} />{" "}
          <Route path="checkout" element={<CheckoutPage />} />
          {/* The new directory page */}
          <Route
            path="store/:storeSlug"
            element={<PublicStorefrontPage />}
          />{" "}
          {/* The new dynamic store page */}
          <Route
            path="trust-and-escrow"
            element={<TrustAndEscrowPage />}
          />{" "}
          {/* <-- ADD THIS LINE */}
        </Route>
        {/* Auth Routes using the new layout */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/create-store" element={<CreateStorePage />} />{" "}
          {/* <-- ADD THIS LINE */}
        </Route>
        {/* Seller Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHomePage />} />
          <Route path="products" element={<MyProductsPage />} />
          <Route path="add-product" element={<AddProductPage />} />
          <Route path="orders" element={<OrdersPage />} />
        </Route>
      </Routes>
    </CartProvider>
  );
}

export default App;
