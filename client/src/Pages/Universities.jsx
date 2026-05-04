import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import UniversityCard from "../components/Universities/UniversityCard";
import Filter from "../components/Universities/Filter";
import { useNavigate } from "react-router-dom";
import { Building2, CheckCircle2, MapPin, Scale } from "lucide-react";

const Universities = () => {
  const [selectedState, setSelectedState] = useState("All States");
  const [sortOption, setSortOption] = useState("Top Rated");
  const [typeFilter, setTypeFilter] = useState("All");
  const [colleges, setColleges] = useState([]);
  const [selectedColleges, setSelectedColleges] = useState([]);

  const navigate = useNavigate();

  const filters = [
    "All States",
    "Delhi NCR",
    "Maharashtra",
    "Karnataka",
    "Tamil Nadu",
    "Uttar Pradesh",
    "Rajasthan",
  ];

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_BACKEND_URI}api/colleges`
        );
        setColleges(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchColleges();
  }, []);

  const handleSelect = (college) => {
    setSelectedColleges((prev) => {
      if (prev.find((c) => c.short === college.short)) {
        return prev.filter((c) => c.short !== college.short);
      }

      if (prev.length >= 4) {
        alert("You can select max 4 colleges");
        return prev;
      }

      return [...prev, college];
    });
  };

  const filteredColleges = useMemo(() => {
    return colleges.filter((c) => {
      const stateMatch =
        selectedState === "All States" || c.state === selectedState;

      const typeMatch = typeFilter === "All" || c.type === typeFilter;

      return stateMatch && typeMatch;
    });
  }, [colleges, selectedState, typeFilter]);

  const goToCompare = () => {
    if (selectedColleges.length < 2) {
      alert("Select at least 2 colleges");
      return;
    }

    navigate("/compare", {
      state: { selectedColleges },
    });
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
        <section className="bg-gradient-to-br from-green-700 via-green-800 to-slate-950 px-4 py-10 text-white sm:px-6 lg:px-16 lg:py-14">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-sm font-medium text-green-100">
              Home / Universities
            </p>

            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <div>
                <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                  Partner Universities & Colleges
                </h1>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-green-50 md:text-base">
                  All 500+ institutions in our network — verified, rated, with
                  real placement data.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-white/10 p-4 backdrop-blur">
                  <p className="text-sm text-green-100">Listed Colleges</p>
                  <p className="mt-1 text-2xl font-bold">
                    {filteredColleges.length}
                  </p>
                </div>

                <div className="rounded-lg bg-white/10 p-4 backdrop-blur">
                  <p className="text-sm text-green-100">Compare Selected</p>
                  <p className="mt-1 text-2xl font-bold">
                    {selectedColleges.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-6 sm:px-6 lg:px-16">
          <div className="mx-auto max-w-7xl space-y-6">
            <div className="rounded-lg border border-green-100 bg-white p-4 shadow-sm md:p-5">
              <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                <div className="min-w-0">
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-green-700">
                    <MapPin size={16} />
                    Browse by state
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {filters.map((f, i) => (
                      <Filter
                        key={i}
                        f={f}
                        selectedState={selectedState}
                        setSelectedState={setSelectedState}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="rounded-lg border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm font-medium text-gray-600">
                    Showing {filteredColleges.length} college
                    {filteredColleges.length !== 1 ? "s" : ""}
                  </div>

                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                  >
                    <option value="All">Type: All</option>
                    <option value="Private">Private</option>
                    <option value="Government">Government</option>
                  </select>
                </div>
              </div>
            </div>

            {selectedColleges.length > 0 && (
              <div className="rounded-lg border border-green-100 bg-white p-4 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                      <CheckCircle2 size={16} className="text-green-700" />
                      {selectedColleges.length} college
                      {selectedColleges.length > 1 ? "s" : ""} selected
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Select at least 2 colleges to compare side by side.
                    </p>
                  </div>

                  <button
                    onClick={goToCompare}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
                  >
                    <Scale size={17} />
                    Compare ({selectedColleges.length})
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredColleges.map((c, i) => (
                <UniversityCard
                  key={i}
                  c={c}
                  handleSelect={handleSelect}
                  selectedColleges={selectedColleges}
                />
              ))}
            </div>

            {filteredColleges.length === 0 && (
              <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
                <Building2 className="mx-auto mb-3 text-green-700" size={36} />
                <h2 className="text-xl font-bold text-gray-950">
                  No universities found
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                  Try changing the state or type filter to see more colleges.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <Divider />
    </>
  );
};

export default Universities;
