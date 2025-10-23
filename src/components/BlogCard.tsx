"use client";
import Link from "next/link";

interface Blog {
  title: string;
  date: string;
  excerpt: string;
  slug: string;
  category?: string;
}

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition duration-300 border border-orange-100 text-left">
      {blog.category && (
        <span className="inline-block bg-orange-50 text-orange-600 text-xs px-2 py-1 rounded mb-2 font-medium">
          {blog.category}
        </span>
      )}
      <p className="text-sm text-gray-500 mb-1">{blog.date}</p>
      <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-orange-600 transition">
        {blog.title}
      </h3>
      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {blog.excerpt}
      </p>
      <Link
        href={`/insights/${blog.slug}`}
        className="text-orange-600 font-semibold hover:text-orange-700 transition"
      >
        Read More →
      </Link>
    </div>
  );
}
