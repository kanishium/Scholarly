import React, { useState } from 'react'
import Navbar from '../components/Home/Navbar'
import Divider from '../components/Home/Divider'

const Contact = () => {
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      alert("Form Submitted Successfully")

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    course: "",
    city: "",
    message: ""
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">

        <div className="w-full md:w-2/3 p-8 md:p-16">

          <p className="text-sm text-gray-500 mb-4">Home / Contact</p>

          <h1 className="text-4xl font-bold mb-4">Talk to an Expert</h1>
          <p className="text-gray-600 mb-8">
            Have questions about admissions, courses, or colleges? Fill out the form and our team will get back to you within 24 hours — completely free.
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-6">

            <div className="flex flex-col md:flex-row gap-4">
              <div className="w-full">
                <label className="block text-sm font-medium mb-1">First Name</label>
                <input
                  required
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium mb-1">Last Name</label>
                <input
                required
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input
              required
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number</label>
              <input
              required
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4">

              <div className="w-full">
                <label className="block text-sm font-medium mb-1">
                  Course Interested In
                </label>
                <select
                required
                  name="course"
                  value={formData.course}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Course</option>
                  <option value="B.Tech — Computer Science">B.Tech — Computer Science</option>
                  <option value="BBA">BBA</option>
                  <option value="MBA">MBA</option>
                </select>
              </div>

              <div className="w-full">
                <label className="block text-sm font-medium mb-1">
                  Preferred City
                </label>
                <select
                required
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select City</option>
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Noida">Noida</option>
                  <option value="Gurgaon">Gurgaon</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Your Message (optional)
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4"
                placeholder="I'm looking for B.Tech CSE colleges..."
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              Send Message →
            </button>

            <p className="text-xs text-gray-500 mt-4">
              By submitting you agree to our Privacy Policy. We never share your data without consent.
            </p>
          </form>
        </div>

        <div className="w-full md:w-1/3 bg-green-700 text-white p-8 md:p-12 flex flex-col justify-between">

          <div>
            <h2 className="text-2xl font-semibold mb-4">
              We're here to help
            </h2>
            <p className="text-sm mb-8">
              Our admission counsellors are available Mon–Sat, 9AM to 7PM. No fee. No pressure.
            </p>

            <div className="space-y-6 text-sm">

              <div>
                <p className="font-semibold">EMAIL US</p>
                <p>hello@educonnect.in</p>
                <p>admissions@educonnect.in</p>
              </div>

              <div>
                <p className="font-semibold">CALL US</p>
                <p>+91 98765 43210</p>
                <p>Mon–Sat, 9AM – 7PM</p>
              </div>

              <div>
                <p className="font-semibold">VISIT US</p>
                <p>Block A, Sector 63</p>
                <p>Noida, Uttar Pradesh 201301</p>
              </div>

              <div>
                <p className="font-semibold">WHATSAPP</p>
                <p>+91 98765 43210</p>
                <p>Quick replies within 1 hour</p>
              </div>
            </div>
          </div>

          <div className="bg-green-600 p-6 rounded-xl mt-8">
            <h3 className="font-semibold mb-2">
              Are you a College or University?
            </h3>
            <p className="text-sm mb-4">
              Join our network of 500+ partner institutions. We bring you qualified, verified student leads.
            </p>
            <button className="bg-white text-green-700 px-4 py-2 rounded-lg font-medium">
              Partner With Us →
            </button>
          </div>
        </div>
      </div>
      <Divider />
    </>
  )
}

export default Contact