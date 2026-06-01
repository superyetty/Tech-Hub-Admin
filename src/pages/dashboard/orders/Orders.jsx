import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { IoEyeOutline } from "react-icons/io5";
import { FiCheckCircle } from "react-icons/fi";
import { TfiPackage } from "react-icons/tfi";
import { FiClock } from "react-icons/fi";
import { FiXCircle } from "react-icons/fi";

const Orders = () => {
  const orders = [
    {
      id: "ORD001",
      customer: "Priya Sharma",
      email: "priya.sharma@example.com",
      product: "Traditional Gold Necklace",
      quantity: 1,
      amount: 145000,
      status: "Delivered",
      date: "2026-01-08",
    },
    {
      id: "ORD002",
      customer: "Amit Patel",
      email: "amit.patel@example.com",
      product: "Diamond Engagement Ring",
      quantity: 1,
      amount: 289000,
      status: "Processing",
      date: "2026-01-09",
    },
    {
      id: "ORD003",
      customer: "Neha Gupta",
      email: "neha.gupta@example.com",
      product: "Pearl Drop Earrings",
      quantity: 2,
      amount: 65000,
      status: "Pending",
      date: "2026-01-09",
    },
    {
      id: "ORD004",
      customer: "Rahul Kumar",
      email: "rahul.kumar@example.com",
      product: "Silver Bracelet",
      quantity: 3,
      amount: 56700,
      status: "Shipped",
      date: "2026-01-07",
    },
    {
      id: "ORD005",
      customer: "Anjali Singh",
      email: "anjali.singh@example.com",
      product: "Kundan Maang Tikka",
      quantity: 1,
      amount: 24500,
      status: "Cancelled",
      date: "2026-01-06",
    },
  ];

  const orderStatus = [
    "All",
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ];
  const [Orders, setOrders] = useState(orders);
  const [searchTerms, setsearchTerms] = useState("");
  const [filterStatus, setFilteredStatus] = useState("All");

  const filteredOrder = Orders.filter((order) => {
    const matchedSearch =
      order.id.toLowerCase().includes(searchTerms.toLowerCase()) ||
      order.product.toLowerCase().includes(searchTerms.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerms.toLowerCase());

    const matchedOrderStatus =
      filterStatus === "All" || order.status === filterStatus;

    return matchedSearch && matchedOrderStatus;
  });

  const navigateColor = (activeTab) => {
    return filterStatus === activeTab
      ? "bg-linear-to-r from-teal-600 to-pink-600 text-white shadow-lg shadow-teal-500/30 font-medium rounded-xl"
      : "text-gray-600 font-medium rounded-lg border-gray-400";
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Delivered":
        return <FiCheckCircle />;
      case "Shipped":
        return <TfiPackage />;
      case "Processing":
        return <FiClock />;
      case "Pending":
        return <FiClock />;
      case "Cancelled":
        return <FiXCircle />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Shipped":
        return "bg-blue-100 text-blue-800";
      case "Processing":
        return "bg-purple-100 text-purple-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
    }
  };

  return (
    <div className="space-y-15 lg:space-y-6 borde">
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between h- 12 borde">
        <div className="w-full lg:w-100 relative h- full">
          <CiSearch
            size={25}
            className="text-gray-500 absolute top-1/2 left-3 -translate-y-1/2 borde"
          />
          <input
            onChange={(e) => {
              setsearchTerms(e.target.value);
            }}
            value={searchTerms}
            type="text"
            placeholder="Search Orders..."
            className="h-12 w-full outline-0 focus:ring-2 focus:ring-purple-300 focus:border-transparent pl-10 border border-gray-300 rounded-xl"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {orderStatus.map((status) => {
            return (
              <button
                onClick={() => {
                  setFilteredStatus(status);
                }}
                key={status}
                className={`px-5 py-2 ${navigateColor(status)} cursor-pointer border`}
              >
                {status}
              </button>
            );
          })}
        </div>
      </div>
      <div className="border border-gray-300 rounded-xl bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-gray-300 border-b bg-gray-50 h-15 ">
              <tr className="text-gray-500 text-sm uppercase tracking-wider borde">
                <th className="px-6 py-3 text-left">Order ID</th>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Product</th>
                <th className="px-6 py-3 text-left">QTY</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Date</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filteredOrder.map((order) => {
                return (
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="whitespace-nowrap px-6 py-6">{order.id}</td>
                    <td className="whitespace-nowrap px-6 py-6">
                      <div className="text-gray-900">{order.customer}</div>
                      <div className="text-gray-500 text-sm">{order.email}</div>
                    </td>
                    <td className="whitespace-nowrap px-6 py-6">
                      {order.product}
                    </td>
                    <td className="whitespace-nowrap px-6 py-6">
                      {order.quantity}
                    </td>
                    <td className="whitespace-nowrap text-gray-900 px-6 py-6 font-medium">
                      {order.amount.toLocaleString("en-NG", {
                        style: "currency",
                        currency: "NGN",
                      })}
                    </td>
                    <td className="whitespace-nowrap px-6 py-6">
                      {order.date}
                    </td>
                    <td className="px-6 py-6 whitespace-nowrap ">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl  ${getStatusColor(order.status)}`}
                      >
                        {getStatusIcon(order.status)}
                        {order.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-6 py-6">
                      <button className="flex items-center gap-1 text-teal-600 hover:text-teal-700 font-medium cursor-pointer">
                        <IoEyeOutline size={20} />
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Orders;
