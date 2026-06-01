import { Outlet } from "react-router-dom";
import NavBar from "../../components/sidebarNav/NavBar";

const Dashboard = () => {
  return (
    <div className=" ">
      <div className="flex">
        <NavBar />
        <main className="p-6 w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
