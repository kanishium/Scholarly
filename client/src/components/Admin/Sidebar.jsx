import React from 'react'
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    const menu = [
    { name: "Dashboard", path: "/admin" },
    { name: "Colleges", path: "/admin/colleges" },
    { name: "Courses", path: "/admin/courses" },
    { name: "Blog", path: "/admin/blog" }
  ];
  return (
    <div className="w-64 bg-[#0F172A] text-white flex flex-col">
      
      <div className="p-5 font-bold text-lg border-b border-gray-700">
        Admin Panel
      </div>

      <div className="flex-1 p-3 space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            end
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg ${
                isActive
                  ? "bg-green-600"
                  : "hover:bg-gray-700"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </div>

    </div>
  )
}

export default Sidebar