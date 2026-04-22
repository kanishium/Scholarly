import React from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Plus,
  ShieldCheck,
} from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-green-100 bg-white p-6 shadow-sm">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          <ShieldCheck size={16} />
          Admin Dashboard
        </span>

        <h1 className="text-3xl font-bold text-gray-950">
          Welcome to Scholarly Admin
        </h1>

        <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-600 md:text-base">
          Manage college listings, course information, blog posts, rankings,
          admissions, fees, placements, and other content shown across the
          Scholarly website.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
          <GraduationCap className="mb-3 text-green-700" size={26} />
          <h2 className="text-lg font-bold text-gray-950">Colleges</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Add, edit, and review college profiles with courses, fees,
            placements, rankings, and campus details.
          </p>
        </div>

        <div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
          <BookOpen className="mb-3 text-green-700" size={26} />
          <h2 className="text-lg font-bold text-gray-950">Courses</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Course data is generated from college profiles, helping students
            discover colleges by program.
          </p>
        </div>

        <div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
          <FileText className="mb-3 text-green-700" size={26} />
          <h2 className="text-lg font-bold text-gray-950">Blogs</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">
            Publish admission guides, cutoff updates, scholarship information,
            and career advice for students.
          </p>
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <LayoutDashboard className="text-green-700" size={24} />
          <div>
            <h2 className="text-xl font-bold text-gray-950">Quick Actions</h2>
            <p className="text-sm text-gray-500">
              Start with the most common admin tasks.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            to="/admin/colleges/add"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
          >
            <Plus size={18} />
            Add College
          </Link>

          <Link
            to="/admin/colleges"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
          >
            <GraduationCap size={18} />
            Manage Colleges
          </Link>

          <Link
            to="/admin/blog/add"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-3 text-sm font-bold text-green-700 transition hover:bg-green-50"
          >
            <FileText size={18} />
            Add Blog
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
