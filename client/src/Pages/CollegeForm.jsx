import { useState } from "react";
import axios from "axios";
const courseOptions = ["B.Tech", "MBA", "B.Com", "M.Tech", "BCA", "MCA"];

function CollegeForm() {
  const [formData, setFormData] = useState({
    short: "",
    name: "",
    logo: "",
    location: "",
    state: "",
    type: "",
    overview: "",

    rating: "",

    ranking: {
      nirf: "",
      indiaToday: "",
      outlook: ""
    },

    courses: [
      { name: "", duration: "", fees: "" }
    ],

    admissions: {
      exams: "",
      process: "",
      eligibility: ""
    },

    fees: {
      avg: "",
      range: ""
    },

    placements: {
      average: "",
      highest: "",
      percentage: ""
    }
  });
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chhattisgarh", "Goa", "Gujarat", "Haryana",
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala",
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  // handle input
  const handleChange = (e, parent = null) => {
    if (parent) {
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [e.target.name]: e.target.value
        }
      }));
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }
  };
  const addCourse = () => {
    setFormData(prev => ({
      ...prev,
      courses: [...prev.courses, { name: "", duration: "", fees: "" }]
    }));
  };

  const handleCourseChange = (index, e) => {
    const updated = [...formData.courses];
    updated[index][e.target.name] = e.target.value;

    setFormData({
      ...formData,
      courses: updated
    });
  };
  // handle courses (multi-select)
  const handleCourseToggle = (course) => {
    setFormData((prev) => {
      const exists = prev.courses.includes(course);

      return {
        ...prev,
        courses: exists
          ? prev.courses.filter((c) => c !== course)
          : [...prev.courses, course],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalData = {
      ...formData,
      admissions: {
        ...formData.admissions,
        exams: formData.admissions.exams.split(",")
      }
    };

    await axios.post(`${import.meta.env.VITE_BACKEND_URI}api/colleges`, finalData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-5xl">
    <div className="mb-8">
      <span className="mb-3 inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
        College Admin
      </span>

      <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">
        Add College Details
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
        Fill in the college profile information including courses, rankings,
        admissions, fees, placements, and campus details.
      </p>
    </div>

    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Basic Info</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add the college name, short code, and location details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            required
            name="short"
            placeholder="Short Name (e.g. VIT)"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            required
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            required
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 md:col-span-2"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">College Details</h2>
          <p className="mt-1 text-sm text-gray-500">
            Select ownership type, state, and campus information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <select
            required
            name="state"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          >
            <option value="">Select State</option>
            {states.map((s, i) => (
              <option key={i} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            required
            name="type"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          >
            <option value="">Select Type</option>
            <option>Private</option>
            <option>Government</option>
          </select>

          <input
            type="number"
            placeholder="Campus Size in acres"
            name="campusSize"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Overview</h2>
          <p className="mt-1 text-sm text-gray-500">
            Write a short introduction about the college.
          </p>
        </div>

        <textarea
          name="overview"
          placeholder="College Overview"
          onChange={handleChange}
          rows={5}
          className="w-full resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
        />
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Stats</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add rating and quick placement highlights.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <input
            required
            name="avg"
            placeholder="Avg Package (₹7.8L)"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            required
            name="placement"
            placeholder="Placement %"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            required
            name="rating"
            placeholder="Rating (4.4)"
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-950">Courses</h2>
            <p className="mt-1 text-sm text-gray-500">
              Add course name, duration, and fee information.
            </p>
          </div>

          <button
            type="button"
            onClick={addCourse}
            className="rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50"
          >
            + Add Course
          </button>
        </div>

        <div className="space-y-4">
          {formData.courses.map((course, index) => (
            <div
              key={index}
              className="grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-3"
            >
              <input
                name="name"
                placeholder="Course Name"
                value={course.name}
                onChange={(e) => handleCourseChange(index, e)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />

              <input
                name="duration"
                placeholder="Duration (e.g. 4 Years)"
                value={course.duration}
                onChange={(e) => handleCourseChange(index, e)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />

              <input
                name="fees"
                placeholder="Fees"
                value={course.fees}
                onChange={(e) => handleCourseChange(index, e)}
                className="rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Rankings</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add ranking details from common ranking platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <input
            name="nirf"
            placeholder="NIRF Ranking"
            onChange={(e) => handleChange(e, "ranking")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="indiaToday"
            placeholder="India Today Ranking"
            onChange={(e) => handleChange(e, "ranking")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="outlook"
            placeholder="Outlook Ranking"
            onChange={(e) => handleChange(e, "ranking")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Fees</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add average fees and overall fee range.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <input
            name="avg"
            placeholder="Avg Fees"
            onChange={(e) => handleChange(e, "fees")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="range"
            placeholder="Fee Range"
            onChange={(e) => handleChange(e, "fees")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Placements</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add placement packages and percentage information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <input
            name="average"
            placeholder="Average Package"
            onChange={(e) => handleChange(e, "placements")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="highest"
            placeholder="Highest Package"
            onChange={(e) => handleChange(e, "placements")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="percentage"
            placeholder="Placement %"
            onChange={(e) => handleChange(e, "placements")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-950">Admissions</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add accepted exams, eligibility, and admission process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <input
            name="exams"
            placeholder="Exams (comma separated)"
            onChange={(e) => handleChange(e, "admissions")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <input
            name="eligibility"
            placeholder="Eligibility"
            onChange={(e) => handleChange(e, "admissions")}
            className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />

          <textarea
            name="process"
            placeholder="Admission Process"
            onChange={(e) => handleChange(e, "admissions")}
            rows={4}
            className="resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
          />
        </div>
      </section>

      <div className=" -mx-4 border-t border-green-100 bg-white/90 px-4 py-4 backdrop-blur sm:mx-0 sm:rounded-lg sm:border sm:shadow-sm">
        <button
          type="submit"
          className="w-full rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 sm:w-auto"
        >
          Save College
        </button>
      </div>
    </form>
  </div>
</div>

  );
}

export default CollegeForm;