import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Clock,
  BookOpen,
  ArrowRight,
  IndianRupee,
  Building2,
} from "lucide-react";
function CourseCard({ course }) {
  const navigate = useNavigate();

const createCourseSlug = (title = "") => {
  return title
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
};

const handleExploreCourse = (course) => {
  const slug = createCourseSlug(course.title);
  navigate(`/course/${slug}`, { state: course });
};

  return (
    <div className="group mb-4 rounded-lg border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg">
  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
    <div className="flex gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-700">
        <GraduationCap className="h-6 w-6" />
      </div>

      <div className="min-w-0">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h2 className="text-lg font-bold text-gray-950">
            {course.title}
          </h2>

          <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
            Most Popular
          </span>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-green-700" />
            {course.duration || "Duration not available"}
          </span>

          <span className="flex items-center gap-1.5">
            <GraduationCap className="h-4 w-4 text-green-700" />
            UG Degree
          </span>

          <span className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4 text-green-700" />
            JEE / State CET
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-600">
            {course.stream || "General Stream"}
          </span>

          <span className="flex items-center gap-1 rounded-md bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
            <IndianRupee className="h-3.5 w-3.5" />
            {course.fees || "Fees not available"}
          </span>
        </div>
      </div>
    </div>

    <div className="flex flex-col gap-3 border-t border-gray-100 pt-4 lg:min-w-[220px] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
      <div className="flex items-center justify-between gap-4 lg:block lg:text-right">
        <p className="flex items-center gap-2 text-sm font-medium text-gray-500 lg:justify-end">
          <Building2 className="h-4 w-4 text-green-700" />
          Colleges Available
        </p>

        <p className="text-2xl font-bold text-green-700">
          {course.colleges || 0}
        </p>
      </div>

      <button
        type="button"
        onClick={() => handleExploreCourse(course)}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
      >
        Explore Colleges
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </button>
    </div>
  </div>
</div>

  );
}

export default CourseCard;