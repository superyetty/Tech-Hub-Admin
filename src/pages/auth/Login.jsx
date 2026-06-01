import { FaRegEnvelope } from "react-icons/fa";
import { HiOutlineLockClosed } from "react-icons/hi2";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-300 flex justify-center items-center h-screen mx-auto">
      <div className="max-w-md w-full flex flex-col gap-y-7">
        <div className="flex flex-col items-center gap-y-3">
          <p className="text-gray-600 font-medium text-2xl">TechHub Wear</p>
          <p className="text-gray-600 font-medium text-xl">Admin Panel</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <h2 className="text-3xl font-semibold mb-6">Welcome Back</h2>
          <form action="" className="flex flex-col gap-y-10">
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
                  placeholder="admin@example.com"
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
                  placeholder="admin@example.com"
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
              Sign In
            </button>
          </form>
          <div className="text-center my-6">
            <p className="text-gray-500 text-xl">
              Don't have an account?{" "}
              <span
                onClick={() => {
                  navigate("/register");
                }}
                className="text-teal-600 hover:text-teal-700 transition font-medium cursor-pointer"
              >
                Register here
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
