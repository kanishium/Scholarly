import React from 'react'
import { useNavigate } from 'react-router-dom';
import { isLoggedIn } from "../../utils/auth";
import {
  MapPin,
  Star,
  IndianRupee,
  TrendingUp,
  GraduationCap,
  ArrowRight,
  Plus,
  Check,
  ShieldCheck,
} from "lucide-react";
const UniversityCard = ({ c, handleSelect, selectedColleges }) => {

  const isSelected = selectedColleges.find(col => col.short === c.short);
  const navigate = useNavigate();

  const handleViewProfile = (college) => {
  if (!isLoggedIn()) {
    navigate("/login", {
      state: {
        redirectTo: `/college/${college.short}`,
        college,
      },
    });
    return;
  }

  navigate(`/college/${college.short}`, { state: college });
};

  return (
    <div className="group overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl">
      <div className="relative flex h-[208px] flex-col justify-between bg-gradient-to-br from-green-600 via-green-700 to-slate-950 p-8 text-white">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-green-700 shadow-sm">
            <ShieldCheck size={14} />
            A++ NAAC
          </span>

          <h2 className="max-w-[120px] truncate text-right text-2xl font-black tracking-normal text-white/90">
            {c.short}
          </h2>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wide text-green-100">
            Featured College
          </p>

          <h3 className="mt-2 line-clamp-2 min-h-[64px] text-2xl font-bold leading-8 text-white">
            {c.name}
          </h3>
        </div>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <MapPin size={17} className="shrink-0 text-green-700" />
          <span className="line-clamp-1">{c.location || "Location not available"}</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg bg-green-50 p-3">
            <IndianRupee className="mb-2 text-green-700" size={18} />
            <p className="truncate text-sm font-bold text-gray-950">
              {c.fees?.avg || "N/A"}
            </p>
            <p className="mt-1 text-xs text-gray-500">Avg Fees</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-3">
            <TrendingUp className="mb-2 text-green-700" size={18} />
            <p className="truncate text-sm font-bold text-gray-950">
              {c.placements?.percentage || "N/A"}
            </p>
            <p className="mt-1 text-xs text-gray-500">Placement</p>
          </div>

          <div className="rounded-lg bg-gray-50 p-3">
            <Star className="mb-2 fill-green-600 text-green-600" size={18} />
            <p className="truncate text-sm font-bold text-gray-950">
              {c.rating || "N/A"}
            </p>
            <p className="mt-1 text-xs text-gray-500">Rating</p>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
            <GraduationCap size={17} className="text-green-700" />
            Popular Courses
          </div>

          <div className="flex flex-wrap gap-2">
            {c.courses?.length ? (
              c.courses.slice(0, 4).map((course, idx) => (
                <span
                  key={idx}
                  className="rounded-md bg-green-100 px-2.5 py-1 text-xs font-medium text-green-700"
                >
                  {course.name}
                </span>
              ))
            ) : (
              <span className="text-sm text-gray-500">No courses available</span>
            )}

            {c.courses?.length > 4 && (
              <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
                +{c.courses.length - 4} more
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => handleViewProfile(c)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            View Profile
            <ArrowRight size={17} />
          </button>

          <button
            onClick={() => handleSelect(c)}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${isSelected
              ? "border-green-600 bg-green-600 text-white"
              : "border-green-600 text-green-700 hover:bg-green-50"
              }`}
          >
            {isSelected ? (
              <>
                <Check size={17} />
                Selected
              </>
            ) : (
              <>
                <Plus size={17} />
                Compare
              </>
            )}
          </button>
        </div>
      </div>
    </div>

  )
}

export default UniversityCard