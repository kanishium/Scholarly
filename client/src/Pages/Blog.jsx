import React, { useEffect, useState } from "react";
import Navbar from "../components/Home/Navbar";
import Divider from "../components/Home/Divider";
import BlogBanner from "../components/Blog/BlogBanner";
import axios from "axios";
import { Calendar, User, Tag, Search } from "lucide-react";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/blogs");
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

  return (
    <>
      <Navbar />
      <BlogBanner />

      <main className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-5xl">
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
            <div className="space-y-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog._id}
                  className="overflow-hidden rounded-lg border border-green-100 bg-white shadow-sm"
                >
                  {blog.image ? (
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="h-64 w-full object-cover md:h-80"
                    />
                  ) : (
                    <div className="flex min-h-[240px] items-center justify-center bg-gradient-to-br from-green-700 to-slate-950 p-8 text-center text-white">
                      <h2 className="text-2xl font-bold md:text-3xl">
                        {blog.title}
                      </h2>
                    </div>
                  )}

                  <div className="p-5 md:p-8">
                    <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-xs font-bold uppercase text-green-700">
                      <Tag size={14} />
                      {blog.category || "General"}
                    </span>

                    <h2 className="text-2xl font-bold leading-tight text-gray-950 md:text-4xl">
                      {blog.title}
                    </h2>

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
                      <p className="mt-6 border-l-4 border-green-600 pl-4 text-base font-medium leading-7 text-gray-700">
                        {blog.excerpt}
                      </p>
                    )}

                    <div className="mt-6 whitespace-pre-line text-sm leading-7 text-gray-700 md:text-base">
                      {blog.content || "No blog content available."}
                    </div>

                    {blog.tags?.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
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
              ))}
            </div>
          )}
        </div>
      </main>

      <Divider />
    </>
  );
};

export default Blog;
