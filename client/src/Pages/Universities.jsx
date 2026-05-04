import React, { useState } from 'react'
import axios from "axios";
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import UniversityCard from '../components/Universities/UniversityCard'
import Filter from '../components/Universities/Filter'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react';

const Universities = () => {

  const [selectedState, setSelectedState] = useState("All States");
  const [sortOption, setSortOption] = useState("Top Rated");
  const [typeFilter, setTypeFilter] = useState("All");

  const filters = [
    "All States",
    "Delhi NCR",
    "Maharashtra",
    "Karnataka",
    "Tamil Nadu",
    "Uttar Pradesh",
    "Rajasthan",
  ];

 const [colleges, setColleges] = useState([]);
 useEffect(() => {
  const fetchColleges = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/colleges`);
      setColleges(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  fetchColleges();
}, []);
  const [selectedColleges, setSelectedColleges] = useState([]);
  const handleSelect = (college) => {
    setSelectedColleges((prev) => {

      // remove if already selected
      if (prev.find(c => c.short === college.short)) {
        return prev.filter(c => c.short !== college.short);
      }

      // limit to 4
      if (prev.length >= 4) {
        alert("You can select max 4 colleges");
        return prev;
      }

      return [...prev, college];
    });
  };

  const filteredColleges = colleges.filter((c) => {
    const stateMatch =
      selectedState === "All States" || c.state === selectedState;

    const typeMatch =
      typeFilter === "All" || c.type === typeFilter;

    return stateMatch && typeMatch;
  });
  const navigate = useNavigate();

const goToCompare = () => {
  if (selectedColleges.length < 2) {
    alert("Select at least 2 colleges");
    return;
  }

  navigate("/compare", {
    state: { selectedColleges }
  });
};

  return (
    <>
      <Navbar />
      <div className="bg-gray-50 min-h-screen">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-green-700 to-[#0F172A] text-white px-6 md:px-16 py-12">
          <p className="text-sm mb-2 opacity-80">Home / Universities</p>
          <h1 className="text-4xl font-bold mb-2">
            Partner Universities & Colleges
          </h1>
          <p className="text-sm opacity-90">
            All 500+ institutions in our network — verified, rated, with real placement data.
          </p>
        </div>

        {/* FILTER BAR */}
        <div className="px-6 md:px-16 py-6 flex flex-col md:flex-row justify-between gap-4">

          {/* Left filters */}
          <div className="flex flex-wrap gap-3">
            {filters.map((f, i) => (
              <Filter key={i} f={f} selectedState={selectedState}
                setSelectedState={setSelectedState} />
            ))}
          </div>

          {/* Right dropdowns */}
          <div className="flex gap-3">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="border rounded-md px-3 py-1 text-sm"
            >
              <option value="All">Type: All</option>
              <option value="Private">Private</option>
              <option value="Government">Government</option>
            </select>
          </div>
        </div>
        {selectedColleges.length > 0 && (
          <div className="px-6 md:px-16 mb-4 flex justify-end">
            <button
              onClick={goToCompare}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
            >
              Compare ({selectedColleges.length})
            </button>
          </div>
        )}

        {/* CARDS */}
        <div className="px-6 md:px-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredColleges.map((c, i) => (
            <UniversityCard
              key={i}
              c={c}
              handleSelect={handleSelect}
              selectedColleges={selectedColleges}
            />
          ))}
        </div>
      </div>
      <Divider />
    </>
  )
}

export default Universities