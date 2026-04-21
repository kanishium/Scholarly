import React, { useEffect, useState } from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import CourseCard from '../components/ComparePage/CourseCard';
import FilterBar from '../components/ComparePage/FilterBar';
import axios from "axios";

const Courses = () => {

  const [courses, setCourses] = useState([]);
  const [filters, setFilters] = useState({
    stream: [],
    duration: [],
    fees: []
  });
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchColleges = async () => {
      const res = await axios.get("http://localhost:5000/api/colleges");
      console.log("API DATA:", res.data);
      const colleges = res.data;
      const courseMap = {};
      const formatTitle = (str) =>
        str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
      colleges.forEach(college => {
        if (!college.courses) return;
        college.courses.forEach(course => {
          const key = course.name.trim().toLowerCase();

          if (!courseMap[key]) {
            courseMap[key] = {
              id: key,
              title: formatTitle(course.name),
              stream: getStream(course.name),
              duration: course.duration || getDuration(course.name),
              fees: course.fees || "N/A",
              colleges: 0
            };
          }

          courseMap[key].colleges += 1;
        });
      });

      setCourses(Object.values(courseMap));
      // console.log("Courses:", Object.values(courseMap)); // 🔥 YOU FORGOT THIS
    };

    fetchColleges();
  }, []);

  const getStream = (course) => {
    const c = course.toLowerCase();

    if (c.includes("tech") || c.includes("engineering")) return "Engineering";
    if (c.includes("mba") || c.includes("bba") || c.includes("management")) return "Management";
    if (c.includes("mbbs") || c.includes("medical") || c.includes("nursing")) return "Medical";
    if (c.includes("law") || c.includes("llb")) return "Law";
    if (c.includes("design")) return "Design";

    return "General";
  };

  const getDuration = (course) => {
    if (course.includes("B.Tech")) return "4 Years";
    if (course.includes("MBA")) return "2 Years";
    if (course.includes("BBA")) return "3 Years";
    return "3 Years";
  };


  useEffect(() => {
    let temp = [...courses];

    if (filters.stream.length > 0) {
      temp = temp.filter(c =>
        filters.stream.includes(c.stream)
      );
    }

    if (filters.duration.length > 0) {
      temp = temp.filter(c =>
        filters.duration.includes(c.duration)
      );
    }

    // 🔥 ADD THIS (search filter)
    if (searchTerm.trim() !== "") {
      temp = temp.filter(c =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCourses(temp);
    // console.log("Filtered:", filteredCourses);

  }, [filters, searchTerm, courses]);


  return (
    <>
      <Navbar />
      <div className="bg-gradient-to-r from-green-800 to-green-500 text-white px-10 py-12">

        <p className="text-sm text-green-200 mb-3">
          Home / Courses
        </p>

        <h1 className="text-4xl font-bold mb-3">
          All Courses
        </h1>

        <p className="text-green-100 max-w-2xl">
          Browse courses available across our 500+ partner colleges.
          Filter by stream, location, or fees.
        </p>

      </div>
      <div className="flex p-10">

        <div className="">
          <FilterBar filters={filters} setFilters={setFilters} courses={courses} />
        </div>

        <div className="w-3/4 p-4">

          {/* SORT BAR */}
          <div className="flex justify-between mb-4">

            <p><span className='font-bold'>Showing {filteredCourses.length} courses</span>  across partner colleges</p>

            <input
              type="text"
              placeholder="Search course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-green-500"
            />

          </div>

          {/* COURSES */}
          {filteredCourses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}

        </div>

      </div>
      <Divider />
    </>
  )
}
export default Courses