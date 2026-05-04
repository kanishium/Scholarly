import {
  BookOpen,
  GraduationCap,
  Home,
  Menu,
  X,
  BarChart3,
  Newspaper,
  Phone,
  LogIn,
  LogOut,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { isLoggedIn, logout, getUser } from "../../utils/auth";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());
  const [user, setUser] = useState(getUser());
  const navigate = useNavigate();

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    setLoggedIn(false);
    setUser(null);
    setIsOpen(false);
    navigate("/");
  };

  const navLinks = [
    { label: "Home", path: "/", icon: Home },
    { label: "Courses", path: "/courses", icon: BookOpen },
    { label: "Universities", path: "/universities", icon: GraduationCap },
    { label: "Compare", path: "/compare", icon: BarChart3 },
    { label: "Blog", path: "/blog", icon: Newspaper },
    { label: "Contact Us", path: "/contact", icon: Phone },
  ];

  const linkClass = ({ isActive }) =>
    `transition hover:text-green-700 ${
      isActive ? "font-semibold text-green-700" : "text-gray-700"
    }`;

  return (
    <nav className="sticky top-0 z-[100] border-b border-green-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="text-2xl font-black text-[#006948]"
        >
          Scholarly
        </Link>

        <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
          {navLinks.map((item) => (
            <li key={item.path}>
              <NavLink to={item.path} className={linkClass}>
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {loggedIn && user?.name && (
            <span className="max-w-[140px] truncate text-sm font-semibold text-gray-700">
              Hi, {user.name}
            </span>
          )}

          {loggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg bg-[#006948] px-4 py-2 text-sm font-bold text-white transition hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
            >
              <LogIn size={17} />
              Login
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-green-100 text-green-700 transition hover:bg-green-50 md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-green-100 bg-white px-4 py-4 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-green-100 text-green-700"
                        : "text-gray-700 hover:bg-green-50 hover:text-green-700"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}

            <div className="mt-3 border-t border-gray-100 pt-3">
              {loggedIn && user?.name && (
                <p className="mb-3 rounded-lg bg-green-50 px-3 py-2 text-sm font-semibold text-green-700">
                  Hi, {user.name}
                </p>
              )}

              {loggedIn ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                >
                  <LogIn size={18} />
                  Login
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
