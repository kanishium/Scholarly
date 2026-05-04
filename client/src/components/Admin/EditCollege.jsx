import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  GraduationCap,
  IndianRupee,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import axios from "axios";

function EditCollege() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    short: "",
    name: "",
    location: "",
    state: "",
    type: "",
    overview: "",
    ranking: {
      nirf: "",
      indiaToday: "",
      outlook: "",
    },
    fees: {
      avg: "",
      range: "",
    },
    placements: {
      average: "",
      highest: "",
      percentage: "",
    },
    admissions: {
      exams: [],
      process: "",
      eligibility: "",
    },
    campusSize: "",
    rating: "",
    courses: [],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/colleges/${id}`);

        setFormData({
          ...res.data,
          ranking: res.data.ranking || {
            nirf: "",
            indiaToday: "",
            outlook: "",
          },
          fees: res.data.fees || {
            avg: "",
            range: "",
          },
          placements: res.data.placements || {
            average: "",
            highest: "",
            percentage: "",
          },
          admissions: res.data.admissions || {
            exams: [],
            process: "",
            eligibility: "",
          },
          courses: res.data.courses?.length
            ? res.data.courses
            : [{ name: "", duration: "", fees: "" }],
        });
      } catch (error) {
        console.error("Failed to fetch college:", error);
        alert("Failed to load college");
      } finally {
        setLoading(false);
      }
    };

    fetchCollege();
  }, [id]);

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100";

  const handleChange = (e, section) => {
    const { name, value } = e.target;

    if (section) {
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [name]: name === "exams"
            ? value.split(",").map((exam) => exam.trim()).filter(Boolean)
            : value,
        },
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCourseChange = (index, e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updatedCourses = [...prev.courses];
      updatedCourses[index] = {
        ...updatedCourses[index],
        [name]: value,
      };

      return {
        ...prev,
        courses: updatedCourses,
      };
    });
  };

  const addCourse = () => {
    setFormData((prev) => ({
      ...prev,
      courses: [...prev.courses, { name: "", duration: "", fees: "" }],
    }));
  };

  const removeCourse = (index) => {
    setFormData((prev) => ({
      ...prev,
      courses: prev.courses.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.put(`${import.meta.env.VITE_BACKEND_URI}api/colleges/${id}`, {
        ...formData,
        campusSize: formData.campusSize ? Number(formData.campusSize) : "",
      });

      alert("Updated Successfully");
      navigate("/admin/colleges");
    } catch (error) {
      console.error("Failed to update college:", error);
      alert("Error updating college");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
        Loading college...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <button
        type="button"
        onClick={() => navigate("/admin/colleges")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
      >
        <ArrowLeft size={18} />
        Back to Colleges
      </button>

      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
          <Building2 size={16} />
          Edit College
        </span>

        <h1 className="text-3xl font-bold text-gray-950">
          Update College Details
        </h1>

        <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">
          Edit college profile information, courses, admission details, fees,
          placements, rankings, and campus details.
        </p>
      </section>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-950">Basic Info</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              name="short"
              value={formData.short || ""}
              onChange={handleChange}
              placeholder="Short Name"
              className={inputClass}
            />

            <input
              name="name"
              value={formData.name || ""}
              onChange={handleChange}
              placeholder="College Name"
              className={inputClass}
            />

            <input
              name="location"
              value={formData.location || ""}
              onChange={handleChange}
              placeholder="Location"
              className={inputClass}
            />

            <input
              name="state"
              value={formData.state || ""}
              onChange={handleChange}
              placeholder="State"
              className={inputClass}
            />

            <input
              name="type"
              value={formData.type || ""}
              onChange={handleChange}
              placeholder="Type"
              className={inputClass}
            />

            <input
              type="number"
              name="campusSize"
              value={formData.campusSize || ""}
              onChange={handleChange}
              placeholder="Campus Size"
              className={inputClass}
            />
          </div>
        </section>

        <section className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-950">Overview</h2>

          <textarea
            name="overview"
            value={formData.overview || ""}
            onChange={handleChange}
            placeholder="College Overview"
            rows={5}
            className={`${inputClass} resize-none`}
          />
        </section>

        <section className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-950">Courses</h2>

          <div className="space-y-4">
            {formData.courses.map((course, index) => (
              <div
                key={index}
                className="grid grid-cols-1 gap-3 rounded-lg bg-gray-50 p-4 md:grid-cols-[1fr_1fr_1fr_auto]"
              >
                <input
                  name="name"
                  value={course.name || ""}
                  onChange={(e) => handleCourseChange(index, e)}
                  placeholder="Course Name"
                  className={inputClass}
                />

                <input
                  name="duration"
                  value={course.duration || ""}
                  onChange={(e) => handleCourseChange(index, e)}
                  placeholder="Duration"
                  className={inputClass}
                />

                <input
                  name="fees"
                  value={course.fees || ""}
                  onChange={(e) => handleCourseChange(index, e)}
                  placeholder="Fees"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => removeCourse(index)}
                  className="inline-flex items-center justify-center rounded-lg border border-red-200 px-3 py-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addCourse}
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-bold text-green-700 hover:bg-green-50"
          >
            <Plus size={17} />
            Add Course
          </button>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
            <h2 className="mb-4 text-lg font-bold text-gray-950">Rankings</h2>

            <div className="space-y-4">
              <input
                name="nirf"
                value={formData.ranking?.nirf || ""}
                onChange={(e) => handleChange(e, "ranking")}
                placeholder="NIRF Ranking"
                className={inputClass}
              />

              <input
                name="indiaToday"
                value={formData.ranking?.indiaToday || ""}
                onChange={(e) => handleChange(e, "ranking")}
                placeholder="India Today Ranking"
                className={inputClass}
              />

              <input
                name="outlook"
                value={formData.ranking?.outlook || ""}
                onChange={(e) => handleChange(e, "ranking")}
                placeholder="Outlook Ranking"
                className={inputClass}
              />
            </div>
          </div>

          <div className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-950">
              <IndianRupee size={20} className="text-green-700" />
              Fees
            </h2>

            <div className="space-y-4">
              <input
                name="avg"
                value={formData.fees?.avg || ""}
                onChange={(e) => handleChange(e, "fees")}
                placeholder="Average Fees"
                className={inputClass}
              />

              <input
                name="range"
                value={formData.fees?.range || ""}
                onChange={(e) => handleChange(e, "fees")}
                placeholder="Fee Range"
                className={inputClass}
              />
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-950">Placements</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <input
              name="average"
              value={formData.placements?.average || ""}
              onChange={(e) => handleChange(e, "placements")}
              placeholder="Average Package"
              className={inputClass}
            />

            <input
              name="highest"
              value={formData.placements?.highest || ""}
              onChange={(e) => handleChange(e, "placements")}
              placeholder="Highest Package"
              className={inputClass}
            />

            <input
              name="percentage"
              value={formData.placements?.percentage || ""}
              onChange={(e) => handleChange(e, "placements")}
              placeholder="Placement %"
              className={inputClass}
            />
          </div>
        </section>

        <section className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm md:p-6">
          <h2 className="mb-4 text-lg font-bold text-gray-950">Admissions</h2>

          <div className="space-y-4">
            <input
              name="exams"
              value={formData.admissions?.exams?.join(", ") || ""}
              onChange={(e) => handleChange(e, "admissions")}
              placeholder="Exams comma separated"
              className={inputClass}
            />

            <input
              name="eligibility"
              value={formData.admissions?.eligibility || ""}
              onChange={(e) => handleChange(e, "admissions")}
              placeholder="Eligibility"
              className={inputClass}
            />

            <textarea
              name="process"
              value={formData.admissions?.process || ""}
              onChange={(e) => handleChange(e, "admissions")}
              placeholder="Admission Process"
              rows={4}
              className={`${inputClass} resize-none`}
            />
          </div>
        </section>

        <section className="sticky bottom-0 rounded-lg border border-green-100 bg-white/95 p-4 shadow-sm backdrop-blur">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:bg-gray-400 sm:w-auto"
          >
            <Save size={18} />
            {saving ? "Updating..." : "Update College"}
          </button>
        </section>
      </form>
    </div>
  );
}

export default EditCollege;
