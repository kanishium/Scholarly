import React from 'react'

const UniversityCard = ({c}) => {
  return (
    <div
            className="bg-white rounded-2xl border hover:shadow-lg transition"
          >
            
            {/* Top Banner */}
            <div className="bg-gradient-to-r from-green-600 to-[#0F172A] text-white p-5 rounded-t-2xl relative">
              <span className="absolute top-3 left-3 text-xs bg-white text-green-700 px-2 py-1 rounded-full">
                A++ NAAC
              </span>
              <h2 className="text-xl font-bold text-right opacity-80">
                {c.short}
              </h2>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4">
              
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-gray-500">📍 {c.location}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 text-center text-sm">
                <div className="bg-gray-100 p-2 rounded">
                  <p className="font-semibold">{c.avg}</p>
                  <p className="text-xs text-gray-500">Avg Package</p>
                </div>
                <div className="bg-gray-100 p-2 rounded">
                  <p className="font-semibold">{c.placement}</p>
                  <p className="text-xs text-gray-500">Placement</p>
                </div>
                <div className="bg-gray-100 p-2 rounded">
                  <p className="font-semibold">{c.rating}⭐</p>
                  <p className="text-xs text-gray-500">Rating</p>
                </div>
              </div>

              {/* Courses */}
              <div className="flex flex-wrap gap-2 text-xs">
                {c.courses.map((course, idx) => (
                  <span
                    key={idx}
                    className="bg-green-100 text-green-700 px-2 py-1 rounded-md"
                  >
                    {course}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-3">
                <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
                  View Profile
                </button>
                <button className="border border-green-600 text-green-700 px-3 rounded-lg hover:bg-green-50">
                  + Compare
                </button>
              </div>
            </div>
          </div>
  )
}

export default UniversityCard