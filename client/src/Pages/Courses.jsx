import React, { useEffect, useState } from "react";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import CourseCard from "../components/ComparePage/CourseCard";
import FilterBar from "../components/ComparePage/FilterBar";
import axios from "axios";
import { Search, SlidersHorizontal } from "lucide-react";

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [filters, setFilters] = useState({
    stream: [],
    duration: [],
    fees: [],
  });
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const getStream = (course) => {
    const c = course.toLowerCase();

    if (c.includes("tech") || c.includes("engineering")) return "Engineering";
    if (c.includes("mba") || c.includes("bba") || c.includes("management")) return "Management";
    if (c.includes("mbbs") || c.includes("medical") || c.includes("nursing")) return "Medical";
    if (c.includes("law") || c.includes("llb")) return "Law";
    if (c.includes("design")) return "Design";

    return "General";
  };

  const getDuration = (course) => {
    const c = course.toLowerCase();

    if (c.includes("b.tech") || c.includes("btech")) return "4 Years";
    if (c.includes("mba")) return "2 Years";
    if (c.includes("bba")) return "3 Years";

    return "3 Years";
  };

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/colleges`);
        const colleges = res.data;
        const courseMap = {};

        const formatTitle = (str) =>
          str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

        colleges.forEach((college) => {
          if (!college.courses) return;

          college.courses.forEach((course) => {
            const key = course.name.trim().toLowerCase();

            if (!courseMap[key]) {
              courseMap[key] = {
                id: key,
                title: formatTitle(course.name),
                stream: getStream(course.name),
                duration: course.duration || getDuration(course.name),
                fees: course.fees || "N/A",
                colleges: 0,
              };
            }

            courseMap[key].colleges += 1;
          });
        });

        setCourses(Object.values(courseMap));
      } catch (error) {
        console.error("Failed to fetch colleges:", error);
      }
    };

    fetchColleges();
  }, []);

  useEffect(() => {
    let temp = [...courses];

    if (filters.stream.length > 0) {
      temp = temp.filter((c) => filters.stream.includes(c.stream));
    }

    if (filters.duration.length > 0) {
      temp = temp.filter((c) => filters.duration.includes(c.duration));
    }

    if (searchTerm.trim() !== "") {
      temp = temp.filter((c) =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(temp);
  }, [filters, searchTerm, courses]);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
        <section className="bg-gradient-to-br from-green-800 via-green-700 to-slate-950 px-4 py-10 text-white sm:px-6 lg:px-16 lg:py-14">
          <p className="mb-3 text-sm text-green-100">Home / Courses</p>

          <h1 className="text-3xl font-bold md:text-5xl">All Courses</h1>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-green-50 md:text-base">
            Browse courses available across our partner colleges. Filter by
            stream, duration, or fees and find colleges offering the course you
            want.
          </p>
        </section>

        <section className="px-4 py-6 sm:px-6 lg:px-16 lg:py-10">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <FilterBar
                  filters={filters}
                  setFilters={setFilters}
                  courses={courses}
                />
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-5 rounded-lg border border-green-100 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-bold text-gray-950">
                      Showing {filteredCourses.length} courses
                    </p>
                    <p className="text-sm text-gray-500">
                      Across partner colleges
                    </p>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setShowFilters((prev) => !prev)}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-50 lg:hidden"
                    >
                      <SlidersHorizontal size={18} />
                      Filters
                    </button>

                    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 sm:min-w-[280px]">
                      <Search size={18} className="shrink-0 text-green-700" />
                      <input
                        type="text"
                        placeholder="Search course..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                </div>

                {showFilters && (
                  <div className="mt-4 border-t border-gray-100 pt-4 lg:hidden">
                    <FilterBar
                      filters={filters}
                      setFilters={setFilters}
                      courses={courses}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                  ))
                ) : (
                  <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
                    <h2 className="text-xl font-bold text-gray-950">
                      No courses found
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                      Try changing your search or removing some filters.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Divider />
    </>
  );
};

export default Courses;
