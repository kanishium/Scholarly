import React from 'react'
const Navbar = () => {

  const tocourses=()=>{
    const element = document.getElementById("hero");

    element.scrollIntoView({
      behavior: "smooth",
    });
  }
  const toaddmission=()=>{
    const element = document.getElementById("addmission");

    element.scrollIntoView({
      behavior: "smooth",
    });
  }
  return (
    <nav className="flex items-center sticky top-0 z-100 justify-between px-8 py-3 bg-gray-100 shadow-sm">
      
      <h1 className="text-2xl font-bold text-green-700">
        Scholarly
      </h1>

      <ul className="flex gap-8 text-gray-700 font-medium">
        <li onClick={()=>tocourses()}  className="hover:text-green-600 cursor-pointer">Courses</li>
        <li className="hover:text-green-600 cursor-pointer">Universities</li>
        <li onClick={()=>toaddmission()} className="hover:text-green-600 cursor-pointer">Admissions</li>
        <li className="hover:text-green-600 cursor-pointer">About Us</li>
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