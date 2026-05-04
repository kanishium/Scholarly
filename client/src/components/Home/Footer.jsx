import React from 'react'
import Divider from './Divider'
import { NavLink } from 'react-router-dom'

const Footer = () => {
  return (

    <div className="bg-[#0f172a] text-white">
      
      {/* TOP SECTION */}
      <div className="bg-[#1e293b] py-16 px-6 md:px-16">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold mb-2">
            How Scholarly Works
          </h2>
          <p className="text-gray-400">
            Get matched to the right college in 4 simple steps
          </p>
        </div>

        {/* STEPS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {[
            {
              id: 1,
              title: "Enter Your Details",
              desc: "Tell us your stream, preferred course, location, and budget.",
            },
            {
              id: 2,
              title: "We Check Availability",
              desc: "We verify if your course is offered by any of our 500+ partner colleges.",
            },
            {
              id: 3,
              title: "Compare Your Options",
              desc: "See cutoffs, avg packages, fees, and student reviews side-by-side.",
            },
            {
              id: 4,
              title: "Apply with Ease",
              desc: "Apply directly through us and our partner handles the rest — zero cost to you.",
            },
          ].map((step) => (
            <div
              key={step.id}
              className="bg-[#273449] rounded-2xl p-6 text-center hover:scale-105 transition"
            >
              <div className="w-10 h-10 mx-auto mb-4 flex items-center justify-center bg-[#006948] rounded-lg font-bold">
                {step.id}
              </div>
              <h3 className="font-semibold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="px-6 md:px-16 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Scholarly</h2>
            <p className="text-gray-400 text-sm">
              India's trusted platform for college discovery. We connect students
              to partner institutions with real, verified data on admissions,
              packages, and placements.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-semibold mb-4">EXPLORE</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer"><NavLink to={"/courses"} >All Courses</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to={"/universities"} >Universities</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to={"/compare"} >Compare Colleges</NavLink></li>
              <li className="hover:text-white cursor-pointer"><NavLink to={"/blog"} >Admission Blog</NavLink></li>
            </ul>
          </div>
          {/* Streams */}
          <div>
            <h3 className="font-semibold mb-4">STREAMS</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">Engineering</li>
              <li className="hover:text-white cursor-pointer">Management</li>
              <li className="hover:text-white cursor-pointer">Medical</li>
              <li className="hover:text-white cursor-pointer">Law & LLB</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">COMPANY</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Partner With Us</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
              <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <Divider/>
      </div>
    </div>
  )
}

export default Footer