import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
// You can add a Footer component here later
import SideCart from "./SideCart";
import Footer from "./Footer";

const MainLayout = () => {
  return (
    <div className="bg-white min-h-screen text-neutral-800">
      <Header /> <SideCart /> {/* <-- ADD THIS LINE */}
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
