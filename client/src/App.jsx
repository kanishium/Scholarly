import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Courses from "./Pages/Courses";
import Universities from "./Pages/Universities";
import Blog from "./Pages/Blog";
import Comparepg from "./Pages/Comparepg";
import Contact from "./Pages/Contact";
import CollegePage from "./Pages/CollegePage";
import CollegeForm from "./Pages/CollegeForm";
import AdminDashboard from "./Pages/AdminDashboard";

import AdminLayout from "./components/Admin/AdminLayout";
import AllColleges from "./components/Admin/AllColleges";
import EditCollege from "./components/Admin/EditCollege";
import CourseColleges from "./components/Course/CourseColleges";
import AddBlog from "./components/Blog/AddBlog";
import EditBlog from "./components/Blog/EditBlog";
import AllBlog from "./components/Admin/AllBlog";
import ProtectedRoute from "./components/Auth/ProtectedRoute";
import AdminLogin from "./components/Admin/AdminLogin";
import AdminProtectedRoute from "./components/Admin/AdminProtectedRoute";
import BlogCard from "./components/Blog/BlogCard";
import BlogDetails from "./components/Blog/BlogDetails";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course/:courseName" element={<CourseColleges />} />

      <Route path="/universities" element={<Universities />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogDetails />} />
      <Route path="/contact" element={<Contact />} />

      <Route
        path="/compare"
        element={
          <ProtectedRoute>
            <Comparepg />
          </ProtectedRoute>
        }
      />

      <Route
        path="/college/:short"
        element={
          <ProtectedRoute>
            <CollegePage />
          </ProtectedRoute>
        }
      />

      <Route path="/admin-login" element={<AdminLogin />} />

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminLayout />
          </AdminProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="colleges" element={<AllColleges />} />
        <Route path="colleges/add" element={<CollegeForm />} />
        <Route path="colleges/edit/:id" element={<EditCollege />} />
        <Route path="courses" element={<h1>Courses</h1>} />
        <Route path="blog" element={<AllBlog />} />
        <Route path="blog/add" element={<AddBlog />} />
        <Route path="blog/edit/:id" element={<EditBlog />} />
      </Route>

    </Routes>
  );
};

export default App;
