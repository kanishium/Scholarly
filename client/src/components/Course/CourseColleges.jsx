import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  GraduationCap,
  IndianRupee,
  MapPin,
  Search,
  Star,
  Check,
  Scale,
} from "lucide-react";

const normalizeCourse = (value = "") =>
  value
    .toLowerCase()
    .replace(/\./g, "")
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");

const formatCourseName = (value = "") => {
  const names = {
    btech: "B.Tech",
    mtech: "M.Tech",
    mba: "MBA",
    bba: "BBA",
    bca: "BCA",
    bsc: "B.Sc",
    msc: "M.Sc",
  };

  return names[value] || value.toUpperCase();
};

function CourseColleges() {
  const { courseName } = useParams();
  const navigate = useNavigate();

  const [colleges, setColleges] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedColleges, setSelectedColleges] = useState([]);

  const selectedCourse = formatCourseName(courseName);

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URI}api/colleges`);
        const data = await res.json();
        setColleges(data);
      } catch (error) {
        console.error("Failed to fetch colleges:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchColleges();
  }, []);

  const filteredColleges = useMemo(() => {
    return colleges.filter((college) => {
      const hasCourse = college.courses?.some(
        (course) => normalizeCourse(course.name) === normalizeCourse(courseName)
      );

      const matchesSearch =
        college.name?.toLowerCase().includes(search.toLowerCase()) ||
        college.location?.toLowerCase().includes(search.toLowerCase()) ||
        college.state?.toLowerCase().includes(search.toLowerCase());

      return hasCourse && matchesSearch;
    });
  }, [colleges, courseName, search]);

  const handleSelectCollege = (college) => {
    const alreadySelected = selectedColleges.some(
      (item) => item._id === college._id
    );

    if (alreadySelected) {
      setSelectedColleges((prev) =>
        prev.filter((item) => item._id !== college._id)
      );
      return;
    }

    if (selectedColleges.length >= 2) {
      alert("You can compare up to 2 colleges only.");
      return;
    }

    setSelectedColleges((prev) => [...prev, college]);
  };

  const handleCompare = () => {
    if (selectedColleges.length < 2) {
      alert("Please select 2 colleges to compare.");
      return;
    }

    navigate("/compare", {
      state: { selectedColleges },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <section className="mb-8 rounded-lg border border-green-100 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="mb-3 inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                Course Colleges
              </span>

              <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">
                Colleges Offering {selectedCourse}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                Compare colleges based on location, fees, ratings, placement
                performance, and available course details.
              </p>
            </div>

            <div className="rounded-lg bg-green-700 px-5 py-4 text-white">
              <p className="text-sm text-green-100">Total Colleges</p>
              <p className="text-3xl font-bold">{filteredColleges.length}</p>
            </div>
          </div>
        </section>

        <div className="mb-6 flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm">
          <Search size={20} className="text-green-700" />
          <input
            type="text"
            placeholder="Search by college, city, or state"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {selectedColleges.length > 0 && (
          <div className="mb-6 flex flex-col gap-3 rounded-lg border border-green-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {selectedColleges.length} college
                {selectedColleges.length > 1 ? "s" : ""} selected for compare
              </p>
              <p className="text-xs text-gray-500">
                Select up to 2 colleges offering {selectedCourse}
              </p>
            </div>

            <button
              onClick={handleCompare}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <Scale size={17} />
              Compare Colleges
            </button>
          </div>
        )}

        {loading ? (
          <div className="rounded-lg bg-white p-8 text-center text-gray-500 shadow-sm">
            Loading colleges...
          </div>
        ) : filteredColleges.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredColleges.map((college) => {
              const matchedCourse = college.courses?.find(
                (course) =>
                  normalizeCourse(course.name) === normalizeCourse(courseName)
              );

              const isSelected = selectedColleges.some(
                (item) => item._id === college._id
              );

              return (
                <div
                  key={college._id || college.short}
                  className={`rounded-lg border bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg ${
                    isSelected
                      ? "border-green-500 ring-2 ring-green-100"
                      : "border-gray-100 hover:border-green-200"
                  }`}
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="line-clamp-2 text-lg font-bold text-gray-950">
                        {college.name}
                      </h2>

                      <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                        <MapPin size={16} className="text-green-700" />
                        {college.location}
                        {college.state ? `, ${college.state}` : ""}
                      </p>
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">
                      {college.short}
                    </span>
                  </div>

                  <div className="mb-4 rounded-lg bg-green-50 p-4">
                    <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-green-800">
                      <GraduationCap size={17} />
                      {matchedCourse?.name || selectedCourse}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-gray-500">Duration</p>
                        <p className="font-semibold text-gray-900">
                          {matchedCourse?.duration || "No data"}
                        </p>
                      </div>

                      <div>
                        <p className="text-gray-500">Course Fees</p>
                        <p className="font-semibold text-gray-900">
                          {matchedCourse?.fees || "No data"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-5 grid grid-cols-3 gap-2 text-sm">
                    <div className="rounded-lg bg-gray-50 p-3">
                      <IndianRupee size={17} className="mb-2 text-green-700" />
                      <p className="truncate font-bold text-gray-950">
                        {college.fees?.avg || "N/A"}
                      </p>
                      <p className="text-xs text-gray-500">Avg Fees</p>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3">
                      <Building2 size={17} className="mb-2 text-green-700" />
                      <p className="truncate font-bold text-gray-950">
                        {college.placements?.percentage || "N/A"}
                      </p>
                      <p className="text-xs text-gray-500">Placement</p>
                    </div>

                    <div className="rounded-lg bg-gray-50 p-3">
                      <Star
                        size={17}
                        className="mb-2 fill-green-600 text-green-600"
                      />
                      <p className="truncate font-bold text-gray-950">
                        {college.rating || "N/A"}
                      </p>
                      <p className="text-xs text-gray-500">Rating</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() =>
                        navigate(`/college/${college.short}`, { state: college })
                      }
                      className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
                    >
                      View College Profile
                    </button>

                    <button
                      onClick={() => handleSelectCollege(college)}
                      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
                        isSelected
                          ? "border border-green-600 bg-green-600 text-white"
                          : "border border-green-200 text-green-700 hover:bg-green-50"
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check size={16} />
                          Selected
                        </>
                      ) : (
                        "Compare"
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-gray-200 bg-white p-10 text-center shadow-sm">
            <GraduationCap className="mx-auto mb-3 text-green-700" size={36} />
            <h2 className="text-xl font-bold text-gray-950">
              No colleges found
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              No college currently offers {selectedCourse}, or it does not match
              your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default CourseColleges;
