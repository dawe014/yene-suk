import React from "react";
import { NavLink } from "react-router-dom"; // Use NavLink for active styling
import { LayoutGrid, Package, PlusCircle, ShoppingCart } from "lucide-react";

const navLinks = [
  { to: "/dashboard", text: "Dashboard", icon: <LayoutGrid size={20} /> },
  {
    to: "/dashboard/products",
    text: "My Products",
    icon: <Package size={20} />,
  },
  {
    to: "/dashboard/add-product",
    text: "Add Product",
    icon: <PlusCircle size={20} />,
  },
  { to: "/dashboard/orders", text: "Orders", icon: <ShoppingCart size={20} /> },
];

const DashboardSidebar = () => {
  // Style for active NavLink
  const activeLinkStyle = {
    backgroundColor: "#357ABD", // primary.DEFAULT
    color: "white",
  };

  return (
    <aside className="w-64 bg-white flex-shrink-0 border-r border-neutral-200">
      <div className="p-6">
        <h2 className="font-display text-2xl font-bold text-neutral-800">
          Seller Hub
        </h2>
      </div>
      <nav className="px-4">
        <ul>
          {navLinks.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end // Use 'end' for the main dashboard link to avoid it matching all child routes
                style={({ isActive }) =>
                  isActive ? activeLinkStyle : undefined
                }
                className="flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-neutral-600 hover:bg-primary/10 hover:text-primary transition-colors"
              >
                {link.icon}
                <span>{link.text}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
