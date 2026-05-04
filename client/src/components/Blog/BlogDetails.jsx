import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Calendar, Tag, User } from "lucide-react";
import Navbar from "../Home/Navbar";
import Divider from "../Home/Divider";

const BlogDetails = () => {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);

  useEffect(() => {
    const fetchBlog = async () => {
      if (location.state) return;

      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/blogs/${slug}`);
        setBlog(res.data);
      } catch (error) {
        console.error("Failed to fetch blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [slug, location.state]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-green-50 p-10 text-center text-gray-500">
          Loading blog...
        </div>
      </>
    );
  }

  if (!blog) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-green-50 p-10 text-center">
          <h1 className="text-2xl font-bold text-gray-950">Blog not found</h1>
          <button
            onClick={() => navigate("/blog")}
            className="mt-5 rounded-lg bg-green-600 px-5 py-2 text-white"
          >
            Back to Blogs
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-10">
        <article className="mx-auto max-w-4xl overflow-hidden rounded-lg border border-green-100 bg-white shadow-sm">
          {blog.image ? (
            <img
              src={blog.image}
              alt={blog.title}
              className="h-72 w-full object-cover md:h-96"
            />
          ) : (
            <div className="flex min-h-[260px] items-center justify-center bg-gradient-to-br from-green-700 to-slate-950 p-8 text-center text-white">
              <h1 className="text-3xl font-bold md:text-4xl">{blog.title}</h1>
            </div>
          )}

          <div className="p-5 md:p-8">
            <button
              onClick={() => navigate("/blog")}
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
            >
              <ArrowLeft size={18} />
              Back to Blogs
            </button>

            <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase text-green-700">
              <Tag size={14} />
              {blog.category || "General"}
            </span>

            <h1 className="text-3xl font-bold leading-tight text-gray-950 md:text-5xl">
              {blog.title}
            </h1>

            <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <User size={16} className="text-green-700" />
                {blog.author || "Scholarly Team"}
              </span>

              <span className="flex items-center gap-2">
                <Calendar size={16} className="text-green-700" />
                {blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString()
                  : "No date"}
              </span>
            </div>

            {blog.excerpt && (
              <p className="mt-7 border-l-4 border-green-600 pl-4 text-lg font-medium leading-8 text-gray-700">
                {blog.excerpt}
              </p>
            )}

            <div className="mt-8 whitespace-pre-line text-base leading-8 text-gray-700">
              {blog.content || "No blog content available."}
            </div>

            {blog.tags?.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {blog.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </article>
      </main>

      <Divider />
    </>
  );
};

export default BlogDetails;
