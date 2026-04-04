import React, { useState } from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import UniversityCard from '../components/Universities/UniversityCard'
import Filter from '../components/Universities/Filter'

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

  const colleges = [
    {
      short: "VIT",
      name: "VIT Vellore",
      location: "Vellore, Tamil Nadu · Private University",
      state: "Tamil Nadu",
    type: "Private",
      avg: "₹8.2L",
      placement: "94%",
      rating: "4.6",
      courses: ["B.Tech", "MBA", "MCA", "M.Tech"]
    },
    {
      short: "SRM",
      name: "SRM Institute of Technology",
      location: "Chennai, Tamil Nadu · Deemed University",
      state: "Tamil Nadu",
    type: "Private",

      avg: "₹7.1L",
      placement: "91%",
      rating: "4.3",
      courses: ["B.Tech", "BCA", "MBA"]
    },
    {
      short: "AMY",
      name: "Amity University Noida",
      location: "Noida, Uttar Pradesh · Private University",

    state: "Uttar Pradesh",
    type: "Private",
      avg: "₹6.5L",
      placement: "87%",
      rating: "4.1",
      courses: ["MBA", "BBA", "LLB", "B.Tech"]
    },
    {
      short: "CHA",
      name: "Chandigarh University",
      location: "Chandigarh, Punjab · Private University",

    state: "Punjab",
    type: "Private",
      avg: "₹7.8L",
      placement: "93%",
      rating: "4.4",
      courses: ["B.Tech", "MBA", "B.Com"]
    },
    {
      short: "LPU",
      name: "Lovely Professional University",
      location: "Phagwara, Punjab · Private University",

    state: "Punjab",
    type: "Private",
      avg: "₹5.9L",
      placement: "88%",
      rating: "4.2",
      courses: ["B.Tech", "BCA", "B.Sc"]
    },
  ];
  const filteredColleges = colleges.filter((c) => {
    if (selectedState === "All States") return true;
    return c.state === selectedState;
  });
  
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
              <Filter key={i}  f={f} selectedState={selectedState}
  setSelectedState={setSelectedState} />
            ))}
          </div>

          {/* Right dropdowns */}
          <div className="flex gap-3">
            <select className="border rounded-md px-3 py-1 text-sm">
              <option>Sort: Top Rated</option>
              <option>Sort: Placement</option>
            </select>

            <select className="border rounded-md px-3 py-1 text-sm">
              <option>Type: All</option>
              <option>Private</option>
              <option>Government</option>
            </select>
          </div>
        </div>

        {/* CARDS */}
        <div className="px-6 md:px-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredColleges.map((c, i) => (
            <UniversityCard key={i} c={c}  />
          ))}
        </div>
      </div>
      <Divider />
    </>
  )
}

export default Universities