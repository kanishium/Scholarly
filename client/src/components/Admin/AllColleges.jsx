import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Edit,
  GraduationCap,
  MapPin,
  Plus,
  Search,
  Trash2,
} from "lucide-react";

const AllColleges = () => {
  const [colleges, setColleges] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const fetchColleges = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/colleges`);
      setColleges(res.data);
    } catch (error) {
      console.error("Failed to fetch colleges:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchColleges();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this college?")) return;

    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URI}api/colleges/${id}`);
      fetchColleges();
    } catch (error) {
      console.error("Failed to delete college:", error);
      alert("Failed to delete college");
    }
  };

  const filteredColleges = colleges.filter((college) => {
    const query = searchTerm.toLowerCase();

    return (
      college.name?.toLowerCase().includes(query) ||
      college.short?.toLowerCase().includes(query) ||
      college.state?.toLowerCase().includes(query) ||
      college.type?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              <GraduationCap size={16} />
              College Manager
            </span>

            <h1 className="text-3xl font-bold text-gray-950">Colleges</h1>

            <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">
              Manage all college records, including profile details, courses,
              rankings, admissions, fees, and placements.
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/colleges/add")}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-700"
          >
            <Plus size={18} />
            Add College
          </button>
        </div>
      </section>

      <section className="rounded-lg border border-gray-100 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold text-gray-700">
            Showing {filteredColleges.length} of {colleges.length} colleges
          </p>

          <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2.5 focus-within:border-green-500 focus-within:ring-2 focus-within:ring-green-100 md:min-w-[320px]">
            <Search size={18} className="text-green-700" />
            <input
              type="text"
              placeholder="Search college, state, type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
      </section>

      {loading ? (
        <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
          Loading colleges...
        </div>
      ) : filteredColleges.length === 0 ? (
        <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
          <GraduationCap className="mx-auto mb-3 text-green-700" size={38} />
          <h2 className="text-xl font-bold text-gray-950">No colleges found</h2>
          <p className="mt-2 text-sm text-gray-500">
            Add a new college or try another search.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm">
          <div className="hidden grid-cols-[1.4fr_0.8fr_0.7fr_180px] border-b border-gray-100 bg-gray-50 px-5 py-3 text-sm font-bold text-gray-600 md:grid">
            <p>College</p>
            <p>Location</p>
            <p>Type</p>
            <p className="text-right">Actions</p>
          </div>

          <div className="divide-y divide-gray-100">
            {filteredColleges.map((c) => (
              <div
                key={c._id}
                className="grid gap-4 p-5 md:grid-cols-[1.4fr_0.8fr_0.7fr_180px] md:items-center"
              >
                <div className="min-w-0">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      {c.short || "N/A"}
                    </span>

                    <span className="text-xs font-medium text-gray-500">
                      {c.rating ? `${c.rating} rating` : "No rating"}
                    </span>
                  </div>

                  <h2 className="line-clamp-2 font-bold text-gray-950">
                    {c.name}
                  </h2>

                  <p className="mt-1 text-sm text-gray-500 md:hidden">
                    {c.state || "N/A"} • {c.type || "N/A"}
                  </p>
                </div>

                <p className="hidden items-center gap-2 text-sm text-gray-500 md:flex">
                  <MapPin size={16} className="text-green-700" />
                  {c.location || c.state || "N/A"}
                </p>

                <span className="hidden w-fit rounded-md bg-gray-100 px-3 py-1 text-sm font-semibold text-gray-600 md:inline-flex">
                  {c.type || "N/A"}
                </span>

                <div className="flex gap-3 md:justify-end">
                  <button
                    onClick={() =>
                      navigate(`/admin/colleges/edit/${c._id}`, { state: c })
                    }
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-green-200 px-3 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50 md:flex-none"
                  >
                    <Edit size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(c._id)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 md:flex-none"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AllColleges;
