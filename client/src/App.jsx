import React from 'react'
import { Routes, Route, Link } from "react-router-dom";
import Home from './Pages/Home';
import Courses from './Pages/Courses';
import Universities from './Pages/Universities';
import Blog from './Pages/Blog';
import Comparepg from './Pages/Comparepg';
import Contact from './Pages/Contact';
import CollegePage from './Pages/CollegePage';
import CollegeForm from './Pages/CollegeForm';
import AdminDashboard from './Pages/AdminDashboard';
import AdminLayout from './components/Admin/AdminLayout';
import AllColleges from './components/Admin/AllColleges';
import EditCollege from './components/Admin/EditCollege';
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/compare" element={<Comparepg />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/college/:name" element={<CollegePage />} />
        <Route path="/admin" element={<AdminLayout />}>

          <Route index element={<AdminDashboard />} />
          <Route path="colleges" element={<AllColleges/>} />
          <Route path="colleges/add" element={<CollegeForm/>} />
          <Route path="colleges/edit/:id" element={<EditCollege />} />
          <Route path="courses" element={<h1>Courses</h1>} />
          <Route path="blog" element={<h1>Blog</h1>} />

        </Route>
      </Routes>
    </>
  )
}

export default App