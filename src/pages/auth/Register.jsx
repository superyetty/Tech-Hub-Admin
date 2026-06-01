import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineLockClosed } from "react-icons/hi2";
import { RxPerson } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-400 flex justify-center items-center h-screen">
      <div className="max-w-md w-full flex flex-col gap-y-7">
        <div className="flex flex-col items-center gap-y-3">
          <p className="text-gray-600 font-medium text-2xl">TechHub Wear</p>
          <p className="text-gray-600 font-medium text-xl">Admin Panel</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <h2 className="text-3xl font-semibold mb-6">Create Account</h2>
          <form action="" className="flex flex-col gap-y-10">
            <div className="flex flex-col gap-y-4">
              <label htmlFor="email" className="text-lg font-semibold">
                Full Name
              </label>
              <div className="border border-gray-400 h-14 flex items-center gap-x-3 pl-3 rounded-lg">
                <RxPerson size={25} className="text-gray-400" />
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="Full name"
                  className="text-lg h-full w-full outline-0"
                />
              </div>
            </div>
            <div className="flex flex-col gap-y-4">
              <label htmlFor="email" className="text-lg font-semibold">
                Email Address
              </label>
              <div className="border border-gray-400 h-14 flex items-center gap-x-3 pl-3 rounded-lg">
                <FaRegEnvelope size={25} className="text-gray-400" />
                <input
                  type="text"
                  id="email"
                  name="email"
                  placeholder="Email"
                  className="text-lg h-full w-full outline-0"
                />
              </div>
            </div>
            <div className="flex flex-col gap-y-4">
              <label htmlFor="password" className="text-lg font-semibold">
                Password
              </label>
              <div className="border border-gray-400 h-14 flex items-center gap-x-3 pl-3 rounded-lg">
                <HiOutlineLockClosed size={25} className="text-gray-400" />
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder="Password"
                  className="text-lg h-full w-full outline-0"
                />
              </div>
            </div>
            <div className="flex flex-col gap-y-4">
              <label htmlFor="password" className="text-lg font-semibold">
                Confirm Password
              </label>
              <div className="border border-gray-400 h-14 flex items-center gap-x-3 pl-3 rounded-lg">
                <HiOutlineLockClosed size={25} className="text-gray-400" />
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className="text-lg h-full w-full outline-0"
                />
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-x-2 ">
                <label className="flex justify-center h-4 w-4 cursor-pointer">
                  <input type="checkbox" className="hidden peer" />
                  <div className="h-4 w-4 border border-gray-400 peer-checked:bg-black rounded"></div>
                </label>
                <p className="text-gray-600 text-lg">Remember me</p>
              </div>
              <div>
                <p className="text-teal-600 hover:text-teal-700 text-lg font-semibold cursor-pointer">
                  Forgot password?
                </p>
              </div>
            </div>

            <button
              className="border h-14 text-white font-medium bg-linear-to-r from-teal-600 to-pink-600
           hover:from-teal-700 hover:to-pink-700 transition
           shadow-lg shadow-teal-500/30 rounded-lg cursor-pointer"
            >
              Create Account
            </button>
          </form>
          <div className="text-center my-6">
            <p className="text-gray-500 text-xl">
              Already have an account?{" "}
              <span
                onClick={() => {
                  navigate("/login");
                }}
                className="text-teal-600 hover:text-teal-700 transition font-medium ml-2 cursor-pointer"
              >
                Sign in here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
