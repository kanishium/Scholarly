import { BookOpen, Clock, GraduationCap } from "lucide-react";

function CourseCard({ course }) {
  return (
    <div className="flex justify-between items-center mb-4 bg-white  rounded-2xl p-5 shadow-lg hover:shadow-md transition-all">

      {/* LEFT SECTION */}
      <div className="flex items-start gap-4">

        {/* Icon */}
        <div className="bg-green-100 p-3 rounded-xl">
          <GraduationCap className="w-6 h-6 text-green-700" />
        </div>

        {/* Content */}
        <div>
          {/* Title */}
          <h2 className="text-lg font-semibold text-gray-800">
            {course.title}
          </h2>

          {/* Info Row */}
          <div className="flex gap-4 text-sm text-gray-500 mt-1">

            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {course.duration}
            </span>

            <span className="flex items-center gap-1">
              <GraduationCap className="w-4 h-4" />
              UG Degree
            </span>

            <span className="flex items-center gap-1">
              <BookOpen className="w-4 h-4" />
              JEE / State CET
            </span>

          </div>

          {/* Tags */}
          <div className="flex gap-2 mt-2 flex-wrap">
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-md">
              Most Popular
            </span>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
              {course.stream}
            </span>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
              {course.fees}
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="text-right flex flex-col items-end gap-3">

        {/* Colleges Count */}
        <div>
          <p className="text-green-700 text-xl font-semibold">
            {course.colleges}
          </p>
          <p className="text-xs text-gray-500">
            colleges available
          </p>
        </div>

        {/* Button */}
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
          Explore Colleges
        </button>

      </div>
    </div>
  );
}

export default CourseCard;