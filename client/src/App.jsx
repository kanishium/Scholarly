import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Home from './Pages/Home';
import Courses from './Pages/Courses';
import Universities from './Pages/Universities';
import Blog from './Pages/Blog';
import Comparepg from './Pages/Comparepg';
import Contact from './Pages/Contact';
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/compare" element={<Comparepg />} />
        <Route path="/contact" element={<Contact/>} />

      </Routes>
    </>
  )
}

export default App