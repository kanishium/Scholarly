import React from 'react'

const CollegeTabs = () => {
  const tabs = [
    "overview",
    "courses",
    "admissions",
    "fees",
    "placements",
    "reviews"
  ];

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="sticky top-0 bg-white z-50 border-b px-6 md:px-16">
      
      <div className="flex gap-6 py-3 text-sm font-medium text-gray-600">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => scrollTo(tab)}
            className="hover:text-green-600 capitalize"
          >
            {tab}
          </button>
        ))}
      </div>

    </div>)
}

export default CollegeTabs