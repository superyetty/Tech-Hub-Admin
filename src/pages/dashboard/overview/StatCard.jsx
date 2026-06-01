import { PiCurrencyDollarLight } from "react-icons/pi";
import { LuShoppingCart } from "react-icons/lu";
import { AiOutlineProduct } from "react-icons/ai";
import { LuUsersRound } from "react-icons/lu";
import { IoIosTrendingUp } from "react-icons/io";
import { IoIosTrendingDown } from "react-icons/io";

const StatCard = ({ label, value, change, isPositive, icon, color }) => {
  return (
    <div className="border border-gray-100 bg-white shadow-sm p-6">
      <div className=" flex items-center justify-around">
        <div className="flex flex-col gap-y-2">
          <p className="text-gray-700 text-xl font-medium whitespace-nowrap">{label}</p>
          <p className="text-3xl font-semibold">{value}</p>
          <div className="flex gap-x-2">
            {isPositive ? (
              <IoIosTrendingUp size={25} className="text-green-600" />
            ) : (
              <IoIosTrendingDown size={25} className="text-red-600" />
            )}
            <p className="text-lg">{change}</p>
          </div>
        </div>
        <div
          className={`border h-13 w-13 flex text-white justify-center items-center rounded-lg bg-linear-to-br ${color}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
