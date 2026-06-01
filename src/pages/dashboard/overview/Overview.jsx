import React from "react";
import StatCard from "./StatCard";
import { IoIosTrendingUp } from "react-icons/io";
import { IoIosTrendingDown } from "react-icons/io";
import { PiCurrencyDollarLight } from "react-icons/pi";
import { LuShoppingCart } from "react-icons/lu";
import { AiOutlineProduct } from "react-icons/ai";
import { LuUsersRound } from "react-icons/lu";
import { SalesChart, CategoryChart } from "./SalesChart";

const Overview = () => {
  const stats = [
    {
      label: "Total Revenue",
      value: "$3500",
      change: "+12.5%",
      category: "revenue",
      isPositve: true,
      icon: <PiCurrencyDollarLight size={30} />,
      color: "from-green-500 to-emerald-600",
    },
    {
      label: "Total Orders",
      value: 500,
      change: "+8.2%",
      category: "orders",
      isPositive: true,
      icon: <LuShoppingCart size={30} />,
      color: "from-blue-500 to-cyan-600",
    },
    {
      label: "Total Products",
      value: 5000,
      change: "+3.1%",
      category: "products",
      isPositive: true,
      icon: <AiOutlineProduct size={30} />,

      color: "from-teal-600 to-pink-600",
    },
    {
      label: "Total Users",
      value: 250,
      change: "-2.4%",
      category: "users",
      isPositive: false,
      icon: <LuUsersRound size={30} />,
      color: "from-orange-500 to-amber-600",
    },
  ];
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6">
        {stats.map((stat, i) => {
          return (
            <StatCard
              key={i}
              label={stat.label}
              value={stat.value}
              category={stat.category}
              isPositive={stat.isPositive}
              icon={stat.icon}
              change={stat.change}
              color={stat.color}
            />
          );
        })}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SalesChart />
        <CategoryChart />
      </div>
    </div>
  );
};

export default Overview;
