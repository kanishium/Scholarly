
import { MenuIcon } from 'lucide-react';
import React, { useState } from 'react'
import { Link, Navigate } from 'react-router-dom';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)


  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-gray-100 shadow-sm sticky top-0 z-100">
      
      <h1 className="text-2xl font-bold text-green-700">
        <Link to="/">Scholarly</Link>
      </h1>
      <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
        <li><Link to="/courses" className="hover:text-green-600">Courses</Link></li>
        <li><Link to="/universities" className="hover:text-green-600">Universities</Link></li>
        <li><Link to="/compare" className="hover:text-green-600">Compare</Link></li>
        <li><Link to="/blog" className="hover:text-green-600">Blog</Link></li>
        <li><Link to="/contact" className="hover:text-green-600">Contact Us</Link></li>
      </ul>

      <div className="hidden space-x-2 md:block">
        <Link to={"/collegeform"}  className="bg-[#006948] text-white px-4 py-2 rounded-md hover:bg-green-700">
          As a College
        </Link>
        <Link to={"/courses"}  className="bg-[#006948] text-white px-4 py-2 rounded-md hover:bg-green-700">
          Get Started
        </Link>
      </div>

      <div className="md:hidden">
        <button onClick={() => setIsOpen(!isOpen)}>
          <MenuIcon/>
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center gap-4 py-4 md:hidden">
          <Link to="/courses" onClick={() => setIsOpen(false)}>Courses</Link>
          <Link to="/universities" onClick={() => setIsOpen(false)}>Universities</Link>
          <Link to="/compare" onClick={() => setIsOpen(false)}>Compare</Link>
          <Link to="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact Us</Link>

          <button className="bg-[#006948] text-white px-4 py-2 rounded-md">
            Get Started
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar