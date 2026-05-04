import React, { useState } from "react";
import axios from "axios";

const AddBlog = () => {
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    image: "",
    author: "",
    category: "",
    tags: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" ? { slug: createSlug(value) } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      await axios.post(`${import.meta.env.VITE_BACKEND_URI}api/blogs`, payload);

      setMessage("Blog added successfully.");

      setFormData({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        image: "",
        author: "",
        category: "",
        tags: "",
      });
    } catch (error) {
      console.error("Failed to add blog:", error);
      setMessage("Failed to add blog. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <span className="mb-3 inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
            Blog Admin
          </span>

          <h1 className="text-3xl font-bold text-gray-950">Add Blog</h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
            Create a new blog post for the Scholarly blog page. Add title,
            excerpt, content, image, category, author, and tags.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-lg border border-green-100 bg-white p-5 shadow-sm md:p-6"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              required
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Blog Title"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 md:col-span-2"
            />

            <input
              required
              name="slug"
              value={formData.slug}
              onChange={handleChange}
              placeholder="blog-slug"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            <input
              required
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Author"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            <input
              required
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Category"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

            <input
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="Tags comma separated"
              className="rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 md:col-span-2"
            />

            <textarea
              required
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Short Excerpt"
              rows={3}
              className="resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 md:col-span-2"
            />

            <textarea
              required
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Full Blog Content"
              rows={8}
              className="resize-none rounded-lg border border-gray-300 px-3 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 md:col-span-2"
            />
          </div>

          {message && (
            <p
              className={`rounded-lg px-4 py-3 text-sm font-semibold ${
                message.includes("successfully")
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto"
          >
            {loading ? "Adding Blog..." : "Add Blog"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlog;
