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
    { label: "Avg. Package", key: "avg" },
    { label: "Placement Rate", key: "placement" },
    { label: "Student Rating", key: "rating" },
    { label: "State", key: "state" },
    { label: "Type", key: "type" }
  ];
  if (selectedColleges.length === 0) {
    return (
      <>
        <Navbar />
        <div className="px-6 md:px-16 py-10 bg-gray-50">

          {/* Breadcrumb */}
          <p className="text-sm text-gray-500 mb-2">
            Home / Compare / B.Tech CSE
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
          Home / Compare / B.Tech CSE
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
      <div className="p-6">

        <div className="bg-white rounded-2xl overflow-hidden shadow">

          {/* HEADER */}
          <div
            className="grid bg-[#0F172A] text-white font-semibold"
            style={{
              gridTemplateColumns: `200px repeat(${selectedColleges.length}, 1fr)`
            }}
          >
            <div className="p-4">Parameter</div>

            {selectedColleges.map((c, i) => (
              <div key={i} className="p-4 text-center">
                {c.name}
              </div>
            ))}
          </div>

          {/* ROWS */}
          {parameters.map((param, i) => (
            <div
              key={i}
              className="grid border-t text-sm"
              style={{
                gridTemplateColumns: `200px repeat(${selectedColleges.length}, 1fr)`
              }}
            >

              {/* LEFT LABEL */}
              <div className="p-4 bg-gray-100 font-medium">
                {param.label}
              </div>

              {/* VALUES */}
              {selectedColleges.map((c, j) => (
                <div key={j} className="p-4 text-center">
                  {c[param.key]}
                </div>
              ))}

            </div>
          ))}

        </div>
      </div>
      <Divider />
    </>
  )
}

export default Comparepg