import { useState } from "react";
import { CiSearch } from "react-icons/ci";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { IoCallOutline } from "react-icons/io5";
import { RiDeleteBinLine } from "react-icons/ri";
import { FiEdit } from "react-icons/fi";
import { FiUserPlus } from "react-icons/fi";
// import { useAdmin } from "../../../components/ShopContext/AdminContext";
// import { useEffect } from "react";

const Users = () => {
  const userRole = ["All", "Admin", "Customer"];

  const users = [
    {
      id: "USR001",
      name: "Priya Sharma",
      email: "priya.sharma@example.com",
      phone: "+91 98765 43210",
      role: "Customer",
      totalOrders: 12,
      totalSpent: 456000,
      status: "Active",
      joinDate: "2025-06-15",
    },
    {
      id: "USR002",
      name: "Amit Patel",
      email: "amit.patel@example.com",
      phone: "+91 87654 32109",
      role: "Customer",
      totalOrders: 8,
      totalSpent: 289000,
      status: "Active",
      joinDate: "2025-07-22",
    },
    {
      id: "USR003",
      name: "Admin User",
      email: "admin@radhakrishna.com",
      phone: "+91 99999 88888",
      role: "Admin",
      totalOrders: 0,
      totalSpent: 0,
      status: "Active",
      joinDate: "2025-01-01",
    },
    {
      id: "USR004",
      name: "Neha Gupta",
      email: "neha.gupta@example.com",
      phone: "+91 76543 21098",
      role: "Customer",
      totalOrders: 15,
      totalSpent: 567800,
      status: "Active",
      joinDate: "2025-05-10",
    },
    {
      id: "USR005",
      name: "Rahul Kumar",
      email: "rahul.kumar@example.com",
      phone: "+91 65432 10987",
      role: "Customer",
      totalOrders: 3,
      totalSpent: 87500,
      status: "Inactive",
      joinDate: "2025-11-03",
    },
  ];

  // const { fetchUsers } = useAdmin();
  const [Users, setUsers] = useState(users);
  // const [Users, setUsers] = useState([]);
  const [searchTerms, setsearchTerms] = useState("");
  const [filteredRole, setFilteredRole] = useState("All");
  const [isLoading, setIsLoading] = useState(false);

  // useEffect(() => {
  //   getUsers();
  // }, []);

  // const getUsers = async () => {
  //   setIsLoading(true);
  //   const res = await fetchUsers();
  //   if (res.success) {
  //     setUsers(res.users);
  //     setIsLoading(false);
  //     // console.log("users:", Users);
  //   } else {
  //     console.log("an error occured, users could not be fteched.");
  //   }
  // };

  const filteredUsers = Users.filter((user) => {
    const matchedSearch =
      user.name.toLowerCase().includes(searchTerms.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerms.toLowerCase()) ||
      user.phoneNumber.toLowerCase().includes(searchTerms.toLowerCase());

    const matchedRole = filteredRole === "All" || user.role === filteredRole;

    return matchedSearch && matchedRole;
  });

  const navigateColor = (activeTab) => {
    return filteredRole === activeTab
      ? "bg-linear-to-r from-teal-600 to-pink-600 text-white shadow-lg shadow-teal-500/30"
      : "bg-white text-gray-600 font-medium rounded-lg border-gray-400 hover:bg-gray-50";
  };

  const roleBgColor = (role) => {
    switch (role) {
      case "Customer":
        return "bg-blue-100 text-blue-800";
      case "Admin":
        return "bg-green-200 text-green-800";
    }
  };

  const activeBgColor = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-200 text-green-800";
      case "Inactive":
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-5 borde">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="relative sm:w-70 md:w-70 lg:w-100 h- full w- full borde">
          <CiSearch
            value={searchTerms}
            onChange={(e) => {
              setsearchTerms(e.target.value);
            }}
            size={23}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
          <input
            placeholder="Search Users..."
            className="h-12 sm:w-full md:w-full lg:w-full text-lg text pl-10 outline-0 focus:ring-2 focus:ring-purple-500 focus:border-transparent border border-gray-300 rounded-xl"
          />
        </div>
        <div className="flex flex-wrap  gap-2 h-full">
          {userRole.map((role) => {
            return (
              <button
                onClick={() => {
                  setFilteredRole(role);
                }}
                key={role}
                className={`px-5 py-2 rounded-xl border ${navigateColor(role)} cursor-pointer`}
              >
                {role}
              </button>
            );
          })}
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-linear-to-r from-teal-600 to-pink-600 text-white font-medium hover:from-teal-700 hover:to-pink-700 transition shadow-lg shadow-teal-500/30 cursor-pointer">
            <FiUserPlus size={23} />
            Add User
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        <div className="border border-gray-100 shadow-sm bg-white p-5 rounded-xl">
          <p className="text-sm text-gray-600 mb-2">Total Users</p>
          <p className="text-2xl font-bold text-gray-800">{Users.length}</p>
        </div>
        <div className="border border-gray-100 shadow-sm bg-white p-5 rounded-xl">
          <p className="text-sm text-gray-600 mb-2">Active Users</p>
          <p className="text-2xl font-bold text-green-600">
            {Users.filter((user) => user.status === "Active").length}
          </p>
        </div>
        <div className="border border-gray-100 shadow-sm bg-white p-5 rounded-xl">
          <p className="text-sm text-gray-600 mb-2">Customers</p>
          <p className="text-2xl font-bold text-purple-600">
            {Users.filter((user) => user.role === "Customer").length}
          </p>
        </div>
        <div className="border border-gray-100 shadow-sm bg-white p-5 rounded-xl">
          <p className="text-sm text-gray-600 mb-2">Admins</p>
          <p className="text-2xl font-bold text-red-600">
            {Users.filter((user) => user.role === "Admin").length}
          </p>
        </div>
      </div>
      <div className="border border-gray-300 rounded-xl bg-white shadow-sm overflow-hidden">
        <div className="overflo w-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-300 bg-gray-50 h-15">
              <tr className="uppercase text-gray-500 text-sm tracking-wider">
                <th className="borde px-6 py-3 text-left">user</th>
                <th className="borde px-6 py-3 text-left">contact</th>
                <th className="borde px-6 py-3 text-left">role</th>
                <th className="borde px-6 py-3 text-left">orders</th>
                <th className="borde px-6 py-3 text-left">total spent</th>
                <th className="borde px-6 py-3 text-left">status</th>
                <th className="borde px-6 py-3 text-left">join date</th>
                <th className="borde px-6 py-3 text-left">actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, i) => {
                return (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="whitespace-nowwrap px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 bg-linear-to-br from-teal-600 to-pink-600 h-10 text-white font-medium flex justify-center items-center rounded-full">
                          {/* {user.firstName.charAt(0)} */}
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-gray-900 text-lg font-medium">
                            {user.name}
                          </p>
                          {/* <p className="text-gray-900 text-lg font-medium">
                            {user.firstName}
                          </p> */}
                          <p className="text-sm text-gray-800">{user.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      <div>
                        <div className="flex items-center gap-1">
                          <HiOutlineEnvelope className="text-gray-500" />
                          <p className="text-gray-900">{user.email}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <IoCallOutline className="text-gray-500" />
                          <p className="text-gray-900">{user.phone}</p>
                          {/* <p className="text-gray-900">{user.phoneNumber}</p> */}
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full font-semibold text-sm ${roleBgColor(user.role)}`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      {user.totalOrders}
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4 font-medium">
                      {user.totalSpent.toLocaleString("en-NG", {
                        style: "currency",
                        currency: "NGN",
                      })}
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      <span
                        className={`px-3 py-1 font-semibold rounded-full text-sm ${activeBgColor(user.status)}`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      {new Date(user.joinDate).toLocaleDateString()}
                    </td>
                    <td className="whitespace-nowwrap px-6 py-4">
                      <button className="flex gap-2 cursor-pointer">
                        <FiEdit className="text-teal-600" />
                        <RiDeleteBinLine className="text-red-600" />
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

export default Users;
