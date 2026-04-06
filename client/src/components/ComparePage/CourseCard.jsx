import React from "react";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm mb-4 flex justify-between items-center border">

      {/* LEFT SIDE */}
      <div>
        <h2 className="text-lg font-semibold mb-2">
          {course.title}
        </h2>

        {/* DETAILS */}
        <div className="text-sm text-gray-500 flex gap-4 mb-2">
          <span>⏱ {course.duration}</span>
          <span>🎓 {course.degree}</span>
          <span>📘 {course.exam}</span>
        </div>

        {/* TAGS */}
        <div className="flex gap-2 flex-wrap">
          {course.tags?.map((tag, index) => (
            <span
              key={index}
              className="text-xs px-2 py-1 rounded-md bg-gray-100"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="text-right">
        <p className="text-green-600 text-xl font-bold">
          {course.colleges}
        </p>
        <p className="text-sm text-gray-500 mb-2">
          colleges available
        </p>

        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700">
          Explore Colleges
        </button>
      </div>
    </div>
  );
};

export default CourseCard;