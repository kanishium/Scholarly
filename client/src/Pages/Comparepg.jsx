import React, { useEffect, useState } from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import FilterBar from '../components/ComparePage/FilterBar';
import CourseCard from '../components/ComparePage/CourseCard';

const Comparepg = () => {
  const courses = [
  {
    id: 1,
    title: "B.Tech — Computer Science & Engineering",
    stream: "Engineering",
    duration: "4 Years",
    fees: "Under 1 Lakh",
    colleges: 48,
  },
  {
    id: 2,
    title: "MBA — Master of Business Administration",
    stream: "Management",
    duration: "2 Years",
    fees: "2–5 Lakh",
    colleges: 32,
  },
  {
    id: 3,
    title: "MBBS — Bachelor of Medicine, Bachelor of Surgery",
    stream: "Medical",
    duration: "5.5 Years",
    fees: "5–10 Lakh",
    colleges: 156,
  },
  {
    id: 4,
    title: "LLB — Bachelor of Laws",
    stream: "Law",
    duration: "3 Years",
    fees: "1–3 Lakh",
    colleges: 89,
  },
  {
    id: 5,
    title: "BA — English Literature",
    stream: "Arts & Humanities",
    duration: "3 Years",
    fees: "Under 1 Lakh",
    colleges: 245,
  },
  {
    id: 6,
    title: "B.Tech — Mechanical Engineering",
    stream: "Engineering",
    duration: "4 Years",
    fees: "1–2 Lakh",
    colleges: 67,
  },
  {
    id: 7,
    title: "BDS — Bachelor of Dental Surgery",
    stream: "Medical",
    duration: "5 Years",
    fees: "3–7 Lakh",
    colleges: 112,
  },
  {
    id: 8,
    title: "BA LLB — Integrated Law",
    stream: "Law",
    duration: "5 Years",
    fees: "3–6 Lakh",
    colleges: 76,
  },
  {
    id: 9,
    title: "B.Tech — Electrical Engineering",
    stream: "Engineering",
    duration: "4 Years",
    fees: "Under 1 Lakh",
    colleges: 54,
  },
  {
    id: 10,
    title: "M.Tech — Computer Science",
    stream: "Engineering",
    duration: "2 Years",
    fees: "1–3 Lakh",
    colleges: 23,
  },
  {
    id: 11,
    title: "PGDM — Post Graduate Diploma in Management",
    stream: "Management",
    duration: "2 Years",
    fees: "5–12 Lakh",
    colleges: 41,
  },
  {
    id: 12,
    title: "B.Pharm — Bachelor of Pharmacy",
    stream: "Medical",
    duration: "4 Years",
    fees: "2–4 Lakh",
    colleges: 98,
  },
  {
    id: 13,
    title: "LLM — Master of Laws",
    stream: "Law",
    duration: "1 Year",
    fees: "2–5 Lakh",
    colleges: 34,
  },
  {
    id: 14,
    title: "BA — History",
    stream: "Arts & Humanities",
    duration: "3 Years",
    fees: "Under 1 Lakh",
    colleges: 187,
  },
  {
    id: 15,
    title: "B.Tech — Civil Engineering",
    stream: "Engineering",
    duration: "4 Years",
    fees: "1–2 Lakh",
    colleges: 72,
  },
  {
    id: 16,
    title: "BBA — Bachelor of Business Administration",
    stream: "Management",
    duration: "3 Years",
    fees: "1–3 Lakh",
    colleges: 156,
  },
  {
    id: 17,
    title: "BHMS — Bachelor of Homeopathic Medicine & Surgery",
    stream: "Medical",
    duration: "5.5 Years",
    fees: "2–5 Lakh",
    colleges: 89,
  },
  {
    id: 18,
    title: "BA — Psychology",
    stream: "Arts & Humanities",
    duration: "3 Years",
    fees: "Under 1 Lakh",
    colleges: 134,
  },
  {
    id: 19,
    title: "B.Tech — Electronics & Communication",
    stream: "Engineering",
    duration: "4 Years",
    fees: "1–2 Lakh",
    colleges: 61,
  },
  {
    id: 20,
    title: "M.Com — Master of Commerce",
    stream: "Management",
    duration: "2 Years",
    fees: "Under 1 Lakh",
    colleges: 78,
  },
  {
    id: 21,
    title: "BAMS — Bachelor of Ayurvedic Medicine & Surgery",
    stream: "Medical",
    duration: "5.5 Years",
    fees: "2–4 Lakh",
    colleges: 123,
  },
  {
    id: 22,
    title: "BA — Political Science",
    stream: "Arts & Humanities",
    duration: "3 Years",
    fees: "Under 1 Lakh",
    colleges: 201,
  },
  {
    id: 23,
    title: "B.Tech — Information Technology",
    stream: "Engineering",
    duration: "4 Years",
    fees: "Under 1 Lakh",
    colleges: 39,
  },
  {
    id: 24,
    title: "Executive MBA",
    stream: "Management",
    duration: "2 Years",
    fees: "8–15 Lakh",
    colleges: 28,
  },
  {
    id: 25,
    title: "BA — Economics",
    stream: "Arts & Humanities",
    duration: "3 Years",
    fees: "1–2 Lakh",
    colleges: 167,
  }
];

  const [filters, setFilters] = useState({
    stream: [],
    duration: [],
    fees: []
  });
  const [filteredCourses, setFilteredCourses] = useState(courses);
  useEffect(() => {
    let temp = courses;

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

  setFilteredCourses(temp);
}, [filters]);

  return (
    <>
      <Navbar />
      <div className="flex">

        <div className="w-1/4">
          <FilterBar filters={filters} setFilters={setFilters} />
        </div>

        <div className="w-3/4 p-4">

          {/* SORT BAR */}
          <div className="flex justify-between mb-4">
            <p>Showing {filteredCourses.length} courses</p>

            <select>
              <option>Most Popular</option>
              <option>Fees Low to High</option>
            </select>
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

export default Comparepg