import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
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
    avg: "",
    placement: "",
    rating: "",
    courses: [],
  });

  // 🔹 Fetch single college
  useEffect(() => {
    const fetchCollege = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/colleges/${id}`
      );
      setFormData(res.data);
    };

    fetchCollege();
  }, [id]);

  // 🔹 Handle change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // 🔹 Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:5000/api/colleges/${id}`,
        formData
      );

      alert("Updated Successfully ✅");
      navigate("/admin/colleges");

    } catch (err) {
      console.log(err);
      alert("Error updating ❌");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">

      <h1 className="text-xl font-semibold mb-4">
        Edit College
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="College Name"
          className="w-full border p-2 rounded"
        />

        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Location"
          className="w-full border p-2 rounded"
        />

        <input
          name="state"
          value={formData.state}
          onChange={handleChange}
          placeholder="State"
          className="w-full border p-2 rounded"
        />

        <input
          name="avg"
          value={formData.avg}
          onChange={handleChange}
          placeholder="Avg Package"
          className="w-full border p-2 rounded"
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Update College
        </button>

      </form>

    </div>
  );
}

export default EditCollege;