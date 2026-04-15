import { useState } from "react";
import axios from "axios";
const courseOptions = ["B.Tech", "MBA", "B.Com", "M.Tech", "BCA", "MCA"];

function CollegeForm() {
  const [formData, setFormData] = useState({
    short: "",
    name: "",
    location: "",
    state: "",
    type: "",
    avg: "",
    placement: "",
    rating: "",
    courses: [],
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
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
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

    if (formData.rating > 5) {
      return alert("Rating should be less than 5");
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/colleges",
        formData
      );

      alert("College Added Successfully ✅");

      // reset form
      setFormData({
        short: "",
        name: "",
        location: "",
        state: "",
        type: "",
        avg: "",
        placement: "",
        rating: "",
        courses: [],
      });

    } catch (err) {
      console.error(err);
      alert("Error adding college ❌");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow mt-10">

      <h1 className="text-2xl font-semibold mb-6">
        Add College Details
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* BASIC INFO */}
        <div>
          <h2 className="font-semibold mb-3">Basic Info</h2>

          <div className="grid grid-cols-2 gap-4">
            <input required
              name="short"
              placeholder="Short Name (e.g. VIT)"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            />

            <input required
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            />

            <input required
              name="location"
              placeholder="Location"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full col-span-2 focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <h2 className="font-semibold mb-3">Details</h2>

          <div className="grid grid-cols-2 gap-4">

            {/* State Dropdown */}
            <select required
              name="state"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select State</option>
              {states.map((s, i) => (
                <option key={i} value={s}>{s}</option>
              ))}
            </select>

            {/* Type */}
            <select required
              name="type"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select Type</option>
              <option>Private</option>
              <option>Government</option>
            </select>

          </div>
        </div>

        {/* STATS */}
        <div>
          <h2 className="font-semibold mb-3">Stats</h2>

          <div className="grid grid-cols-3 gap-4">
            <input required
              name="avg"
              placeholder="Avg Package (₹7.8L)"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            />

            <input required
              name="placement"
              placeholder="Placement %"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            />

            <input required
              name="rating"
              placeholder="Rating (4.4)"
              onChange={handleChange}
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* COURSES */}
        <div>
          <h2 className="font-semibold mb-3">Courses Offered</h2>

          <div className="flex flex-wrap gap-3">
            {courseOptions.map((course) => (
              <button
                type="button"
                key={course}
                onClick={() => handleCourseToggle(course)}
                className={`px-3 py-1 rounded-lg border ${formData.courses.includes(course)
                    ? "bg-green-600 text-white border-green-600"
                    : "bg-gray-100 border-gray-300"
                  }`}
              >
                {course}
              </button>
            ))}
          </div>
        </div>

        {/* SUBMIT */}
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
          Save College
        </button>

      </form>
    </div>
  );
}

export default CollegeForm;