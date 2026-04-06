import React from 'react'

const BlogCard = ({blog}) => {
  return (
    <div className="bg-white rounded-xl border overflow-hidden hover:shadow-md transition">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-green-700 to-green-500 text-white p-6 text-center">
        <p className="italic">{blog.title}</p>
      </div>

      {/* Content */}
      <div className="p-4">
        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
          {blog.category}
        </span>

        <h3 className="mt-2 font-semibold">{blog.title}</h3>
      </div>
    </div>
  )
}

export default BlogCard