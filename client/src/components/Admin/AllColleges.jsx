import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AllColleges = () => {
    const [colleges, setColleges] = useState([]);
  const navigate = useNavigate();

  // FETCH DATA
  const fetchColleges = async () => {
    const res = await axios.get("http://localhost:5000/api/colleges");
    setColleges(res.data);
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this college?")) return;

    await axios.delete(`http://localhost:5000/api/colleges/${id}`);
    fetchColleges(); // refresh
  };
  return (
     <div>

      {/* HEADER */}
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-semibold">Colleges</h1>

        <button
          onClick={() => navigate("/admin/colleges/add")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          + Add College
        </button>
      </div>

      {/* LIST */}
      <div className="bg-white rounded-xl shadow divide-y">

        {colleges.map((c) => (
          <div
            key={c._id}
            className="flex justify-between items-center p-4"
          >
            {/* INFO */}
            <div>
              <h2 className="font-semibold">{c.name}</h2>
              <p className="text-sm text-gray-500">
                {c.state} • {c.type}
              </p>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-3">
              
              <button
                onClick={() => navigate(`/admin/colleges/edit/${c._id}`, { state: c })}
                className="px-3 py-1 border rounded text-blue-600"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(c._id)}
                className="px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>

            </div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default AllColleges