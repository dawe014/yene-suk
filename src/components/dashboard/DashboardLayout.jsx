import React from "react";
import { Outlet } from "react-router-dom"; // Outlet is a placeholder for child route components
import DashboardSidebar from "./DashboardSidebar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-neutral-100">
      <DashboardSidebar />
      <main className="flex-grow p-8">
        <Outlet /> {/* Child pages will be rendered here */}
      </main>
    </div>
  );
};

export default DashboardLayout;
