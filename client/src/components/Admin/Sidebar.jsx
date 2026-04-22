import React from "react";
import { NavLink } from "react-router-dom";
import { BarChart3, FileText, GraduationCap, LayoutDashboard } from "lucide-react";

const Sidebar = ({ onNavigate }) => {
  const menu = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
    { name: "Colleges", path: "/admin/colleges", icon: GraduationCap },
    { name: "Blog", path: "/admin/blog", icon: FileText },
  ];

  return (
    <div className="flex h-full flex-col bg-slate-950 text-white">
      <div className="border-b border-white/10 px-5 py-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-green-300">
          Scholarly
        </p>

        <h2 className="mt-1 text-xl font-black">Admin Panel</h2>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto p-3">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              onClick={onNavigate}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? "bg-green-600 text-white shadow-sm"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-white/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
            <BarChart3 size={17} className="text-green-300" />
            Admin Tools
          </div>

          <p className="text-xs leading-5 text-gray-400">
            Manage colleges, courses, blogs, and website content from one place.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
