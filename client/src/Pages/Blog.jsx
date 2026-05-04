import React, { useEffect, useState } from "react";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import BlogBanner from "../components/Blog/BlogBanner";
import axios from "axios";
import { Calendar, User, Tag, Search, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Blog = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/blogs`);
        setBlogs(res.data);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const query = searchTerm.toLowerCase();

    return (
      blog.title?.toLowerCase().includes(query) ||
      blog.category?.toLowerCase().includes(query) ||
      blog.author?.toLowerCase().includes(query)
    );
  });

  const handleExploreBlog = (blog) => {
    navigate(`/blog/${blog.slug || blog._id}`, { state: blog });
  };

  return (
    <>
      <Navbar />
      <BlogBanner />

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-3 inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
                Scholarly Blog
              </span>

              <h1 className="text-3xl font-bold text-gray-950 md:text-4xl">
                Latest College Guides
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                Read admission guides, course comparisons, scholarship updates,
                cutoff trends, and career advice from the Scholarly team.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm md:min-w-[320px]">
              <Search size={20} className="text-green-700" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>
          </div>

          {loading ? (
            <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
              Loading blogs...
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-xl font-bold text-gray-950">
                No blogs found
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Try searching with another title, category, or author.
              </p>
            </div>
          ) : (
            <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog._id}
                  className="group flex h-full flex-col overflow-hidden rounded-lg border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                >
                  <div className="h-52 bg-green-700">
                    {blog.image ? (
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-green-700 to-slate-950 p-6 text-center text-white">
                        <h2 className="line-clamp-3 text-xl font-bold">
                          {blog.title}
                        </h2>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase text-green-700">
                      <Tag size={14} />
                      {blog.category || "General"}
                    </span>

                    <h2 className="line-clamp-2 text-xl font-bold leading-snug text-gray-950">
                      {blog.title}
                    </h2>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-600">
                      {blog.excerpt || "Explore this guide from Scholarly."}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <User size={14} className="text-green-700" />
                        {blog.author || "Scholarly Team"}
                      </span>

                      <span className="flex items-center gap-1">
                        <Calendar size={14} className="text-green-700" />
                        {blog.createdAt
                          ? new Date(blog.createdAt).toLocaleDateString()
                          : "No date"}
                      </span>
                    </div>

                    {blog.tags?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {blog.tags.slice(0, 3).map((tag, index) => (
                          <span
                            key={index}
                            className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-600"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleExploreBlog(blog)}
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-700"
                    >
                      Explore Blog
                      <ArrowRight
                        size={17}
                        className="transition group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </section>
          )}
        </div>
      </main>

      <Divider />
    </>
  );
};

export default Blog;
