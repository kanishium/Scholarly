
import React from 'react'
import { Link, Navigate } from 'react-router-dom';
const Navbar = () => {

  return (
    <nav className="flex items-center sticky top-0 z-100 justify-between px-8 py-3 bg-gray-100 shadow-sm">
      
      <h1 className="text-2xl font-bold text-green-700">
        <Link to="/">Scholarly</Link>
      </h1>

      <ul className="flex gap-8 text-gray-700 font-medium">
        <li  className="hover:text-green-600 cursor-pointer">
          <Link to="/courses">Courses</Link>
        </li>
        <li className="hover:text-green-600 cursor-pointer">
          <Link to="/universities">Universities</Link>
        </li>
        <li className="hover:text-green-600 cursor-pointer">
          <Link to="/compare">Compare</Link>
        </li>
        <li className="hover:text-green-600 cursor-pointer">
          <Link to="/blog">Blog</Link>
        </li>
        <li className="hover:text-green-600 cursor-pointer">
          <Link to="/contact">Contact Us</Link>
        </li>
      </ul>

      <div className="flex items-center gap-4">

        <button className="hover:bg-green-700 text-white px-4 py-2 rounded-md bg-[#006948]">
          Get Started
        </button>
      </div>
    </nav>
  )
}

export default Navbar