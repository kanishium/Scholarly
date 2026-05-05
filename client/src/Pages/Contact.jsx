import React, { useState } from "react";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  X,
  XCircle,
} from "lucide-react";

const Contact = () => {
  const [popup, setPopup] = useState({
    show: false,
    type: "",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    course: "",
    city: "",
    message: "",
  });

  const showPopup = (type, message) => {
    setPopup({ show: true, type, message });

    setTimeout(() => {
      setPopup((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const backendUrl = import.meta.env.VITE_BACKEND_URI?.replace(/\/$/, "");

      const res = await fetch(`${backendUrl}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      let data = {};
      try {
        data = await res.json();
      } catch {
        data = {};
      }

      if (!res.ok) {
        throw new Error(data.message || "Failed to submit the form");
      }

      showPopup("success", "Form submitted successfully.");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        course: "",
        city: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      showPopup("error", error.message || "Failed to submit the form.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100";

  return (
    <>
      <Navbar />

      {popup.show && (
        <div className="fixed left-1/2 top-24 z-[200] w-[calc(100%-2rem)] max-w-md -translate-x-1/2">
          <div
            className={`flex items-start gap-3 rounded-xl border px-4 py-4 shadow-xl ${
              popup.type === "success"
                ? "border-green-200 bg-white text-green-700"
                : "border-red-200 bg-white text-red-600"
            }`}
          >
            <div className="shrink-0">
              {popup.type === "success" ? (
                <CheckCircle2 size={22} />
              ) : (
                <XCircle size={22} />
              )}
            </div>

            <div className="flex-1">
              <p className="text-sm font-bold">
                {popup.type === "success"
                  ? "Form Submitted"
                  : "Failed To Submit"}
              </p>
              <p className="mt-1 text-sm">{popup.message}</p>
            </div>

            <button
              type="button"
              onClick={() => setPopup({ show: false, type: "", message: "" })}
              className="shrink-0 text-gray-400 hover:text-gray-600"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50">
        <section className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 rounded-lg border border-green-100 bg-white p-6 shadow-sm md:p-8">
              <p className="mb-3 text-sm font-medium text-gray-500">
                Home / Contact
              </p>

              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <div>
                  <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    <ShieldCheck size={16} />
                    Free Counselling Support
                  </span>

                  <h1 className="text-3xl font-bold leading-tight text-gray-950 md:text-5xl">
                    Talk to an Expert
                  </h1>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 md:text-base">
                    Have questions about admissions, courses, or colleges? Fill
                    out the form and our team will get back to you within 24
                    hours with practical guidance tailored to your interests.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-green-50 p-4">
                    <p className="text-sm text-gray-500">Response Time</p>
                    <p className="mt-1 text-2xl font-bold text-green-700">
                      24 hrs
                    </p>
                  </div>

                  <div className="rounded-lg bg-gray-50 p-4">
                    <p className="text-sm text-gray-500">Partner Colleges</p>
                    <p className="mt-1 text-2xl font-bold text-gray-950">
                      500+
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
              <section className="rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-950">
                    Student Enquiry Form
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    Share your details and preferences so we can guide you
                    toward the right colleges and courses.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        First Name
                      </label>
                      <input
                        required
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Last Name
                      </label>
                      <input
                        required
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="you@gmail.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Phone Number
                    </label>
                    <input
                      required
                      type="text"
                      name="phone"
                      placeholder="+91 99999 99999"
                      value={formData.phone}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Course Interested In
                      </label>
                      <select
                        required
                        name="course"
                        value={formData.course}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select Course</option>
                        <option value="B.Tech — Computer Science">
                          B.Tech — Computer Science
                        </option>
                        <option value="BBA">BBA</option>
                        <option value="MBA">MBA</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-sm font-semibold text-gray-700">
                        Preferred City
                      </label>
                      <select
                        required
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        <option value="">Select City</option>
                        <option value="Delhi NCR">Delhi NCR</option>
                        <option value="Noida">Noida</option>
                        <option value="Gurgaon">Gurgaon</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Your Message (optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      placeholder="I'm looking for B.Tech CSE colleges..."
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-green-400"
                    >
                      <Send size={17} />
                      {submitting ? "Sending..." : "Send Message"}
                    </button>

                    <p className="text-xs leading-5 text-gray-500 sm:max-w-sm sm:text-right">
                      By submitting, you agree to our Privacy Policy. We never
                      share your data without consent.
                    </p>
                  </div>
                </form>
              </section>

              <aside className="space-y-6">
                <section className="overflow-hidden rounded-lg bg-gradient-to-br from-green-700 via-green-800 to-slate-950 p-6 text-white shadow-sm md:p-8">
                  <h2 className="text-2xl font-bold">We’re here to help</h2>
                  <p className="mt-3 text-sm leading-6 text-green-50">
                    Our admission counsellors are available Monday to Saturday,
                    9 AM to 7 PM. No fee. No pressure. Just practical guidance.
                  </p>

                  <div className="mt-6 space-y-5 text-sm">
                    <div className="rounded-lg bg-white/10 p-4">
                      <p className="mb-2 flex items-center gap-2 font-semibold">
                        <Mail size={16} />
                        Email Us
                      </p>
                      <p>hello@educonnect.in</p>
                      <p>admissions@educonnect.in</p>
                    </div>

                    <div className="rounded-lg bg-white/10 p-4">
                      <p className="mb-2 flex items-center gap-2 font-semibold">
                        <Phone size={16} />
                        Call Us
                      </p>
                      <p>+91 98765 43210</p>
                      <p>Mon–Sat, 9 AM – 7 PM</p>
                    </div>

                    <div className="rounded-lg bg-white/10 p-4">
                      <p className="mb-2 flex items-center gap-2 font-semibold">
                        <MapPin size={16} />
                        Visit Us
                      </p>
                      <p>Block A, Sector 63</p>
                      <p>Noida, Uttar Pradesh 201301</p>
                    </div>

                    <div className="rounded-lg bg-white/10 p-4">
                      <p className="mb-2 flex items-center gap-2 font-semibold">
                        <MessageSquare size={16} />
                        WhatsApp
                      </p>
                      <p>+91 98765 43210</p>
                      <p>Quick replies within 1 hour</p>
                    </div>
                  </div>
                </section>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Divider />
    </>
  );
};

export default Contact;
