import React, { useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, Lock, Mail, User, UserPlus } from "lucide-react";
import { saveAuth } from "../utils/auth";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.redirectTo || "/";
  const college = location.state?.college;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URI}api/auth/signup`,
        formData
      );

      saveAuth(res.data.token, res.data.user);

      navigate(redirectTo, {
        state: college,
        replace: true,
      });
    } catch (error) {
      setError(
        error.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-lg border border-green-100 bg-white shadow-sm lg:grid-cols-[0.9fr_1fr]">
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="mb-8">
              <Link to="/" className="text-2xl font-black text-green-700 lg:hidden">
                Scholarly
              </Link>

              <span className="mt-6 inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700 lg:mt-0">
                Create account
              </span>

              <h2 className="mt-4 text-3xl font-bold text-gray-950">
                Join Scholarly
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Sign up to view detailed college profiles and compare colleges.
              </p>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full name
                </label>

                <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
                  <User size={18} className="text-green-700" />
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
                  <Mail size={18} className="text-green-700" />
                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-lg border border-gray-300 px-3 py-3 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100">
                  <Lock size={18} className="text-green-700" />

                  <input
                    required
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    minLength={6}
                    className="w-full bg-transparent text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-gray-500 hover:text-green-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                <UserPlus size={18} />
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                state={{ redirectTo, college }}
                className="font-bold text-green-700 hover:text-green-800"
              >
                Login
              </Link>
            </p>
          </div>

          <div className="hidden bg-gradient-to-br from-green-700 via-green-800 to-slate-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div>
              <Link to="/" className="text-2xl font-black">
                Scholarly
              </Link>

              <h1 className="mt-14 text-4xl font-bold leading-tight">
                Start comparing colleges with confidence.
              </h1>

              <p className="mt-4 max-w-md text-sm leading-6 text-green-50">
                Create your account to access detailed college profiles,
                compare institutions, and make better admission decisions.
              </p>
            </div>

            <div className="rounded-lg bg-white/10 p-5">
              <p className="text-sm leading-6 text-green-50">
                You can browse courses freely. Login is only required when you
                open detailed college profiles or comparison pages.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
