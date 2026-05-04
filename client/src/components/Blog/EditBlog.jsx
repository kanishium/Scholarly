import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URI}api/blogs/id/${id}`);
        const blog = res.data;

        setFormData({
          title: blog.title || "",
          slug: blog.slug || "",
          excerpt: blog.excerpt || "",
          content: blog.content || "",
          image: blog.image || "",
          author: blog.author || "",
          category: blog.category || "",
          tags: blog.tags?.join(", ") || "",
        });
      } catch (error) {
        console.error("Failed to fetch blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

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
    setSaving(true);

    try {
      const payload = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      };

      await axios.put(`${import.meta.env.VITE_BACKEND_URI}api/blogs/${id}`, payload);

      navigate("/all-blogs");
    } catch (error) {
      console.error("Failed to update blog:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-green-50 px-4 py-10 text-center text-gray-600">
        Loading blog...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-gray-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-green-700 hover:text-green-800"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="mb-8">
          <span className="mb-3 inline-flex rounded-full bg-green-100 px-4 py-1 text-sm font-semibold text-green-700">
            Blog Admin
          </span>

          <h1 className="text-3xl font-bold text-gray-950">Edit Blog</h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
            Update blog title, content, image, category, author, and tags.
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

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-400 sm:w-auto"
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditBlog;
