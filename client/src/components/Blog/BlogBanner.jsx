import React from 'react'

const BlogBanner = () => {
  return (
    <div className="bg-gradient-to-r from-green-700 to-green-500 text-white px-6 md:px-10 py-12">
  
  {/* Breadcrumb */}
  <p className="text-sm opacity-80 mb-2">
    Home / Blog
  </p>

  {/* Heading */}
  <h1 className="text-3xl md:text-4xl font-bold mb-2">
    Insights & Admission Guides
  </h1>

  {/* Subtext */}
  <p className="text-sm md:text-base opacity-90 max-w-2xl">
    Expert advice on college admissions, career paths, cutoffs, and more — all for free.
  </p>

</div>
  )
}

export default BlogBanner