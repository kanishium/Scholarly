import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  Edit,
  Plus,
  Search,
  Trash2,
  Calendar,
  User,
  Tag,
} from "lucide-react";

const AllBlog = () => {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${import.meta.env.VITE_BACKEND_URI}api/blogs/${id}`);
      setBlogs((prev) => prev.filter((blog) => blog._id !== id));
    } catch (error) {
      console.error("Failed to delete blog:", error);
    }
  };

  const filteredBlogs = blogs.filter((blog) => {
    const query = searchTerm.toLowerCase();

    return (
      blog.title?.toLowerCase().includes(query) ||
      blog.author?.toLowerCase().includes(query) ||
      blog.category?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-3 inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
              Blog Admin
            </span>

            <h1 className="text-3xl font-bold text-gray-950">All Blogs</h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
              Manage all blog posts. Add new articles, update existing content,
              or remove outdated posts.
            </p>
          </div>

          <Link
            to="add"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
          >
            <Plus size={18} />
            Add Blog
          </Link>
        </div>

        <div className="mb-6 flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm">
          <Search size={20} className="text-green-700" />

          <input
            type="text"
            placeholder="Search by title, author, or category"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>

        {loading ? (
          <div className="rounded-lg bg-white p-10 text-center text-gray-500 shadow-sm">
            Loading blogs...
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="space-y-4">
            {filteredBlogs.map((blog) => (
              <div
                key={blog._id}
                className="rounded-lg border border-gray-100 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-md"
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex min-w-0 gap-4">
                    <img
                      src={
                        blog.image ||
                        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1"
                      }
                      alt={blog.title}
                      className="h-24 w-24 shrink-0 rounded-lg object-cover"
                    />

                    <div className="min-w-0">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                          {blog.category || "General"}
                        </span>

                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar size={14} />
                          {blog.createdAt
                            ? new Date(blog.createdAt).toLocaleDateString()
                            : "No date"}
                        </span>
                      </div>

                      <h2 className="line-clamp-1 text-xl font-bold text-gray-950">
                        {blog.title}
                      </h2>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                        {blog.excerpt}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <User size={14} className="text-green-700" />
                          {blog.author || "Unknown Author"}
                        </span>

                        <span className="flex items-center gap-1">
                          <Tag size={14} className="text-green-700" />
                          {blog.tags?.length ? blog.tags.join(", ") : "No tags"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 gap-3 lg:flex-col">
                    <button
                      onClick={() => navigate(`edit/${blog._id}`)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-green-200 px-4 py-2 text-sm font-semibold text-green-700 transition hover:bg-green-50 lg:flex-none"
                    >
                      <Edit size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(blog._id)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 lg:flex-none"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-green-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-bold text-gray-950">No blogs found</h2>

            <p className="mt-2 text-sm text-gray-500">
              Add your first blog post or try another search.
            </p>

            <Link
              to="/add-blog"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
            >
              <Plus size={18} />
              Add Blog
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllBlog;
