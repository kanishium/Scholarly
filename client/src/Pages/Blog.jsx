import React from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'
import BlogCard from '../components/Blog/BlogCard';
import BlogBanner from '../components/Blog/BlogBanner';

const Blog = () => {
  const blogs = [
    {
      id: 1,
      title: "Top 10 Engineering Colleges for CSE in 2025",
      category: "Admission Guides",
    },
    {
      id: 2,
      title: "MBA after B.Tech: Is it worth it?",
      category: "Career Advice",
    },
    {
      id: 3,
      title: "JEE Main 2025 Expected Cutoffs",
      category: "Cutoff Trends",
    },
    {
      id: 4,
      title: "Scholarships for Engineering 2025",
      category: "Scholarships",
    },
  ];

  return (
    <>
      <Navbar />
      <BlogBanner/>
      <div className="bg-white rounded-2xl overflow-hidden border hover:shadow-lg transition mx-6 md:mx-10 my-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white text-center py-16 px-6">
        <p className="italic text-lg md:text-xl font-medium">
          "Top 10 Engineering Colleges <br /> for CSE in 2025"
        </p>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        
        {/* Tag */}
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
          ADMISSION GUIDE
        </span>

        {/* Title */}
        <h2 className="text-lg md:text-xl font-semibold">
          Top 10 Engineering Colleges for CSE in 2025 — Full Comparison with Fees & Packages
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-500">
          We analyzed placement data, cutoffs, fees, and student reviews across 148 engineering colleges in our network to rank the best institutions for Computer Science in 2025. Here's the complete guide.
        </p>

        {/* Author Info */}
        <div className="flex items-center gap-3 text-sm text-gray-500">
          
          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center text-green-700 font-bold">
            RK
          </div>

          {/* Details */}
          <div>
            <p className="text-gray-700 font-medium">
              Rohit Kumar · Senior Counsellor
            </p>
            <p className="text-xs text-gray-500">
              Dec 15, 2024 · 8 min read · 4.2k views
            </p>
          </div>

        </div>
      </div>
    </div>
      <div className="grid grid-cols-2 px-6 md:px-10 py-12 gap-3">
        {blogs.map((blog, i) => (
          <BlogCard key={i} blog={blog} />
        ))}
      </div>
      <Divider />
    </>
  )
}

export default Blog