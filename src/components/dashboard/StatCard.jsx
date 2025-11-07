import React from "react";

const StatCard = ({ icon, title, value, change, changeType }) => {
  const isPositive = changeType === "positive";
  const changeColor = isPositive ? "text-green-500" : "text-red-500";
  const changeText = isPositive ? `+${change}` : `-${change}`;

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200/80 transform hover:-translate-y-1 transition-transform duration-300">
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-full">{icon}</div>
        <div>
          <p className="text-sm font-medium text-neutral-500">{title}</p>
          <p className="text-2xl font-bold font-display text-neutral-800">
            {value}
          </p>
        </div>
      </div>
      {change && (
        <p className={`text-xs mt-2 ${changeColor}`}>
          <span className="font-semibold">{changeText}</span> vs. last month
        </p>
      )}
    </div>
  );
};

export default StatCard;
