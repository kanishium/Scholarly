import React, { useEffect, useState } from 'react'
import axios from "axios";
function FilterBar({ filters, setFilters, courses }) {

  // 🔥 STREAM COUNTS
  const streamCounts = {};

  courses.forEach(course => {
    const stream = course.stream;
    streamCounts[stream] = (streamCounts[stream] || 0) + 1;
  });

  const streams = Object.entries(streamCounts).map(([name, count]) => ({
    name,
    count
  }));

  // 🔥 DURATION COUNTS
  const durationCounts = {};

  courses.forEach(course => {
    const duration = course.duration;
    durationCounts[duration] = (durationCounts[duration] || 0) + 1;
  });

  const durations = Object.entries(durationCounts).map(([name, count]) => ({
    name,
    count
  }));

  // checkbox handler
  const handleChange = (type, value) => {
    setFilters((prev) => {
      const alreadySelected = prev[type].includes(value);

      return {
        ...prev,
        [type]: alreadySelected
          ? prev[type].filter((item) => item !== value)
          : [...prev[type], value],
      };
    });
  };

  const renderSection = (title, type, data) => (
    <div className="mb-6">
      <h3 className="text-xs font-semibold text-gray-500 mb-3">
        {title}
      </h3>

      <div className="space-y-3">
        {data.map((item, index) => (
          <label key={index} className="flex justify-between cursor-pointer">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters[type].includes(item.name)}
                onChange={() => handleChange(type, item.name)}
                className="accent-green-600 w-4 h-4"
              />
              <span className="text-sm">{item.name}</span>
            </div>

            <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
              {item.count}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-72 bg-gray-100 p-6 rounded-2xl shadow-xl">
      <h2 className="text-lg font-semibold mb-6">Filters</h2>

      {renderSection("STREAM", "stream", streams)}
      {renderSection("DURATION", "duration", durations)}
    </div>
  );
}

export default FilterBar;