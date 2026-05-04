import { useLocation, useParams } from "react-router-dom";
import CollegeHeader from "../components/collegepage/CollegeHeader";
import CollegeTabs from "../components/collegepage/CollegeTabs";
import { useEffect, useState } from "react";
import {
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  IndianRupee,
  BriefcaseBusiness,
  Star,
  Clock,
  BadgeCheck,
  TrendingUp,
  MapPin,
  Building2,
  Award,
  ImageIcon,
  Ruler,
  School,
  FileCheck2,
  Trophy,
} from "lucide-react";
import Navbar from "../components/Home/Navbar";


const CollegePage = () => {
  const { short } = useParams();
  const location = useLocation();

  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadCollege = async () => {
      setLoading(true);
      setNotFound(false);

      if (location.state) {
        setCollege(location.state);
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/colleges/${short}`);
        setCollege(res.data);
      } catch (error) {
        console.error("Failed to fetch college:", error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    loadCollege();
  }, [short, location.state]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (notFound || !college) {
    return <p>College not found</p>;
  }
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
  <CollegeHeader college={college} />

  <main className="px-4 py-8 md:px-16">
    <div className="mx-auto max-w-7xl space-y-10">
      <section className="rounded-lg border border-green-100 bg-white p-6 shadow-sm">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                {college.short || "College"}
              </span>

              <span className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={16} />
                {college.location || "Location not available"}
                {college.state ? `, ${college.state}` : ""}
              </span>

              <span className="flex items-center gap-2 text-sm text-gray-500">
                <Building2 size={16} />
                {college.type || "Type not available"}
              </span>
            </div>

            <h1 className="mb-4 text-3xl font-bold leading-tight text-gray-950 md:text-4xl">
              {college.name || "College Name"}
            </h1>

            <p className="max-w-3xl text-base leading-7 text-gray-600">
              {college.overview ||
                "This college profile gives students a quick overview of academics, admissions, fee structure, placements, rankings, and campus details to help them compare options with confidence."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-green-700 p-5 text-white">
              <Star className="mb-3" size={24} />
              <p className="text-sm text-green-100">Overall Rating</p>
              <p className="text-3xl font-bold">{college.rating || "N/A"}</p>
            </div>

            <div className="rounded-lg border border-green-100 bg-green-50 p-5">
              <Ruler className="mb-3 text-green-700" size={24} />
              <p className="text-sm text-gray-500">Campus Size</p>
              <p className="text-2xl font-bold text-gray-950">
                {college.campusSize ? `${college.campusSize} acres` : "No data"}
              </p>
            </div>

            <div className="col-span-2 rounded-lg border border-gray-100 bg-white p-5 shadow-sm">
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
                <School size={17} className="text-green-700" />
                Quick Summary
              </p>
              <p className="text-sm leading-6 text-gray-600">
                Explore courses, admission requirements, accepted exams,
                estimated fees, rankings, placement performance, and campus
                highlights for {college.short || college.name || "this college"}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {college.images?.length > 0 && (
        <section id="gallery" className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
              <ImageIcon size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Campus Gallery</h2>
              <p className="text-sm text-gray-500">
                A visual look at the campus, infrastructure, and student spaces.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {college.images.map((image, i) => (
              <img
              key={i}
                src={image}
                alt={`${college.name || "College"} campus ${i + 1}`}
                className="h-56 w-full rounded-lg object-cover shadow-sm"
              />
            ))}
          </div>
        </section>
      )}

      <section id="ranking" className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
            <Trophy size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Rankings</h2>
            <p className="text-sm text-gray-500">
              Ranking data from major education publications and national lists.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ["NIRF", college.ranking?.nirf],
            ["India Today", college.ranking?.indiaToday],
            ["Outlook", college.ranking?.outlook],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg bg-gray-50 p-5">
              <Award className="mb-3 text-green-700" size={22} />
              <p className="text-sm text-gray-500">{label}</p>
              <p className="text-xl font-bold text-gray-950">
                {value || "No data"}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="courses" className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
            <GraduationCap size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Courses Offered</h2>
            <p className="text-sm text-gray-500">
              Compare available programs by duration and fee details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {college.courses?.length ? (
            college.courses.map((course, i) => (
              <div
              key={i}
                className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {course.name}
                  </h3>
                  <BadgeCheck className="shrink-0 text-green-600" size={20} />
                </div>

                <p className="mb-4 text-sm leading-6 text-gray-600">
                  This program is designed for students looking to build strong
                  academic foundations and practical career-ready skills.
                </p>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-gray-50 p-3">
                    <p className="mb-1 flex items-center gap-2 text-gray-500">
                      <Clock size={16} />
                      Duration
                    </p>
                    <p className="font-semibold text-gray-900">
                      {course.duration || "No data"}
                    </p>
                  </div>

                  <div className="rounded-lg bg-green-50 p-3">
                    <p className="mb-1 flex items-center gap-2 text-green-700">
                      <IndianRupee size={16} />
                      Fees
                    </p>
                    <p className="font-semibold text-green-800">
                      {course.fees || "No data"}
                    </p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="rounded-lg border border-dashed border-gray-200 bg-white p-5 text-gray-500">
              No course information is currently available.
            </p>
          )}
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section id="admissions" className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
              <ClipboardCheck size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Admissions</h2>
              <p className="text-sm text-gray-500">
                Key entrance exams, eligibility, and admission process.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <p className="mb-2 text-sm font-semibold text-gray-900">
                Accepted Exams
              </p>
              <div className="flex flex-wrap gap-2">
                {college.admissions?.exams?.length ? (
                  college.admissions.exams.map((exam, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700"
                    >
                      {exam}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-500">No data</span>
                )}
              </div>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
                <FileCheck2 size={17} className="text-green-700" />
                Eligibility
              </p>
              <p className="leading-7 text-gray-600">
                {college.admissions?.eligibility || "Eligibility details are not available."}
              </p>
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-gray-900">
                Admission Process
              </p>
              <p className="leading-7 text-gray-600">
                {college.admissions?.process || "Admission process details are not available."}
              </p>
            </div>
          </div>
        </section>

        <section id="fees" className="rounded-lg border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-green-100 text-green-700">
              <IndianRupee size={22} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Fee Structure</h2>
              <p className="text-sm text-gray-500">
                Approximate fee details to help students plan financially.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-lg bg-gray-50 p-5">
              <p className="text-sm text-gray-500">Average Fees</p>
              <p className="mt-1 text-2xl font-bold text-gray-950">
                {college.fees?.avg || "No data"}
              </p>
            </div>

            <div className="rounded-lg bg-green-50 p-5">
              <p className="text-sm text-green-700">Fee Range</p>
              <p className="mt-1 text-2xl font-bold text-green-800">
                {college.fees?.range || "No data"}
              </p>
            </div>

            <p className="text-sm leading-6 text-gray-500">
              Fees may vary depending on course, category, scholarship,
              hostel selection, and admission year.
            </p>
          </div>
        </section>
      </div>

      <section id="placements" className="rounded-lg bg-green-700 p-6 text-white shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/15 text-white">
            <BriefcaseBusiness size={22} />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Placements</h2>
            <p className="text-sm text-green-100">
              Placement outcomes, salary packages, and hiring performance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-white/10 p-5">
            <p className="mb-2 text-sm text-green-100">Average Package</p>
            <p className="text-2xl font-bold">
              {college.placements?.average || "No data"}
            </p>
          </div>

          <div className="rounded-lg bg-white/10 p-5">
            <p className="mb-2 text-sm text-green-100">Highest Package</p>
            <p className="text-2xl font-bold">
              {college.placements?.highest || "No data"}
            </p>
          </div>

          <div className="rounded-lg bg-white/10 p-5">
            <p className="mb-2 flex items-center gap-2 text-sm text-green-100">
              <TrendingUp size={16} />
              Placement Percentage
            </p>
            <p className="text-2xl font-bold">
              {college.placements?.percentage || "No data"}
            </p>
          </div>
        </div>

        <p className="mt-5 max-w-4xl text-sm leading-6 text-green-50">
          Placement statistics help students understand career opportunities,
          recruiter interest, and expected salary outcomes after graduation.
        </p>
      </section>
    </div>
  </main>
</div>

                    </>
  );
};

export default CollegePage;