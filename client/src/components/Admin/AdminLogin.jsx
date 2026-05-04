import React, { useState } from "react";
import axios from "axios";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URI}api/admin/login`,
        formData
      );

      localStorage.setItem("adminToken", res.data.adminToken);
      navigate("/admin");
    } catch (error) {
      setError(error.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-green-50 via-white to-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-lg border border-green-100 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 text-green-700">
            <ShieldCheck size={26} />
          </div>

          <h1 className="text-2xl font-bold text-gray-950">Admin Login</h1>
          <p className="mt-2 text-sm text-gray-500">
            Login to access the Scholarly admin dashboard.
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
            <Mail size={18} className="text-green-700" />
            <input
              required
              type="email"
              name="email"
              placeholder="Admin email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
            <Lock size={18} className="text-green-700" />
            <input
              required
              type="password"
              name="password"
              placeholder="Admin password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
        >
          Login as Admin
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
