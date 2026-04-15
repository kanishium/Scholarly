import React from 'react'

function CollegeHeader({ college }) {
  return (
    <div className="bg-white px-6 md:px-16 py-6 shadow-sm flex justify-between items-center">
      
      {/* Left */}
      <div className="flex items-center gap-4">
        
        <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-bold">
          {college.short}
        </div>

        <div>
          <h1 className="text-xl font-semibold">{college.name}</h1>
          <p className="text-sm text-gray-500">{college.location}</p>
        </div>
      </div>

      {/* Right */}
      <div className="text-right">
        <p className="text-green-600 font-semibold">⭐ {college.rating}</p>
        <button className="mt-2 bg-green-600 text-white px-4 py-2 rounded-lg">
          Apply Now
        </button>
      </div>

    </div>
  );
}

export default CollegeHeader