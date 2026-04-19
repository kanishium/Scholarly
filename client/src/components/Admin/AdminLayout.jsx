import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function AdminLayout() {
  return (
    <div className="flex h-screen">
      
      {/* LEFT SIDEBAR (fixed) */}
      <Sidebar />

      {/* RIGHT SIDE */}
      <div className="flex-1 flex flex-col bg-gray-100">
        
        {/* TOP BAR */}
        <div className="bg-white px-6 py-3 shadow flex justify-between">
          <h1 className="font-semibold">Admin Panel</h1>
          <button className="text-sm bg-red-500 text-white px-3 py-1 rounded">
            Logout
          </button>
        </div>

        {/* 🔥 THIS CHANGES */}
        <div className="p-6 overflow-y-auto">
          <Outlet />
        </div>

      </div>

    </div>
  );
}

export default AdminLayout;