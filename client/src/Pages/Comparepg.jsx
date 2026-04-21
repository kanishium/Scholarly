import React, { useEffect, useState } from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import FilterBar from '../components/ComparePage/FilterBar';
import CourseCard from '../components/ComparePage/CourseCard';
import { useLocation } from 'react-router-dom';

const Comparepg = () => {
  const location = useLocation();
  const selectedColleges = location.state?.selectedColleges || [];
  const parameters = [
    {
      label: "NIRF Ranking",
      getValue: (c) => c.ranking?.nirf || "N/A",
    },
    {
      label: "Average Fees",
      getValue: (c) => c.fees?.avg || "N/A",
    },
    {
      label: "Average Package",
      getValue: (c) => c.placements?.average || "N/A",
    },
    {
      label: "Campus Size",
      getValue: (c) => c.campusSize || "N/A", // if added
    },
    {
      label: "Student Rating",
      getValue: (c) => c.rating || "N/A",
    },
    {
      label: "State",
      getValue: (c) => c.state || "N/A",
    },
    {
      label: "Type",
      getValue: (c) => c.type || "N/A",
    }
  ];
  if (selectedColleges.length === 0) {
    return (
      <>
        <Navbar />
        <div className="px-6 md:px-16 py-10 bg-gray-50">

          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-2">
            Home / Compare
          </p>

          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Compare Colleges
          </h1>

          {/* Subtitle */}
          <p className="text-gray-600 max-w-2xl">
            Select up to <span className='font-bold'>2 colleges</span> and compare them on cutoff, fees, avg package, reviews, and more.
          </p>

        </div>
        <Divider />
      </>
    );
  }
  return (
    <>
      <Navbar />
      <div className="px-6 md:px-16 py-10 bg-gray-50">

        {/* Breadcrumb */}
        <p className="text-sm text-gray-500 mb-2">
          Home / Compare
        </p>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Compare Colleges
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 max-w-2xl">
          Select up to <span className='font-bold'>2 colleges</span> and compare them on cutoff, fees, avg package, reviews, and more.
        </p>

      </div>
      <div className="px-6 md:px-16 mb-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

          {selectedColleges.map((c, i) => (
            <div
              key={i}
              className="border-2 border-green-400 rounded-xl p-6 text-center bg-white hover:shadow-md transition"
            >

              {/* Short Badge */}
              <div className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-lg font-semibold mb-3">
                {c.short}
              </div>

              {/* Name */}
              <h3 className="font-semibold text-gray-800">
                {c.name}
              </h3>

              {/* State */}
              <p className="text-sm text-gray-500 mt-1">
                {c.state}
              </p>

            </div>
          ))}

        </div>

      </div>
      <div className="px-6 md:px-16 pb-12">

        <div className="bg-white rounded-2xl shadow overflow-hidden">

          {/* HEADER */}
          <div
            className="grid bg-[#0F172A] text-white"
            style={{
              gridTemplateColumns: `220px repeat(${selectedColleges.length}, 1fr)`
            }}
          >
            <div className="p-4 font-semibold">Parameter</div>

            {selectedColleges.map((c, i) => (
              <div key={i} className="p-4 text-center">
                <h3 className="font-semibold">{c.short}</h3>
              </div>
            ))}
          </div>

          {/* ROWS */}
          {parameters.map((param, i) => (
            <div
              key={i}
              className="grid border-t items-center"
              style={{
                gridTemplateColumns: `220px repeat(${selectedColleges.length}, 1fr)`
              }}
            >

              {/* LEFT LABEL */}
              <div className="p-4 bg-gray-50 font-medium">
                {param.label}
              </div>

              {/* VALUES */}
              {selectedColleges.map((c, j) => {
                const value = param.getValue(c);

                return (
                  <div
                    key={j}
                    className="p-4 text-center font-medium text-gray-700"
                  >
                    {value}
                  </div>
                );
              })}
            </div>
          ))}

        </div>
      </div>
      <Divider />
    </>
  )
}

export default Comparepg