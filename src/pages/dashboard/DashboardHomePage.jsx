import React from "react";
import StatCard from "../../components/dashboard/StatCard";
import RecentOrders from "../../components/dashboard/RecentOrders";
import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";

const DashboardHomePage = () => {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-4xl font-bold text-neutral-800">
          Welcome back, Seller!
        </h1>
        <p className="mt-2 text-neutral-600">
          Here's a quick overview of your shop's performance this month.
        </p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard
          icon={<DollarSign className="w-6 h-6 text-primary" />}
          title="Total Revenue"
          value="$7,845"
          change="12.5%"
          changeType="positive"
        />
        <StatCard
          icon={<ShoppingCart className="w-6 h-6 text-primary" />}
          title="New Orders"
          value="215"
          change="5.2%"
          changeType="positive"
        />
        <StatCard
          icon={<Package className="w-6 h-6 text-primary" />}
          title="Products in Stock"
          value="89"
        />
        <StatCard
          icon={<Users className="w-6 h-6 text-primary" />}
          title="Total Customers"
          value="3,210"
          change="1.8%"
          changeType="negative"
        />
      </div>

      {/* Recent Orders Table */}
      <RecentOrders />
    </div>
  );
};

export default DashboardHomePage;
