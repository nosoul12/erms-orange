"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchAPI } from "../../../../lib/utils";
export default function IndustryReportsPage() {
  const { slug } = useParams();
  const [category, setCategory] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    fetchAPI(`/categories/${slug}`)
      .then((res) => setCategory(res.data.category))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p>Loading...</p>;
  if (!category) return <p>Category not found.</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-6">{category.name}</h1>
      <p className="text-gray-700 mb-8">{category.description}</p>

      <div className="grid md:grid-cols-3 gap-8">
        {category.reports.items.map((report: any) => (
          <div
            key={report._id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={report.imageUrl}
              alt={report.title}
              className="w-full h-48 object-cover rounded-md mb-3"
            />
            <h2 className="text-lg font-semibold">{report.title}</h2>
            <p className="text-gray-600 mt-2 line-clamp-2">{report.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
