import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

const StaffLayout = () => {
  return (
    <div className="admin-container">
      <Sidebar />
      <main className="admin-content">
        <Outlet />
      </main>
    </div>
  );
};

export default StaffLayout;
