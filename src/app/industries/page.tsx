"use client";
import { useEffect, useState } from "react";
import { fetchAPI } from "../../../lib/utils";
import Link from "next/link";

export default function IndustriesPage() {
  const [industries, setIndustries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAPI("/categories")
      .then((res) => setIndustries(res.data.categories))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Industries We Cover</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {industries.map((ind) => (
          <Link key={ind._id} href={`/industries/${ind.slug}`}>
            <div className="bg-white hover:shadow-lg transition p-6 rounded-xl cursor-pointer">
              <img
                src={ind.thumbnailUrl}
                alt={ind.name}
                className="w-full h-48 object-cover rounded-md mb-4"
              />
              <h2 className="text-xl font-semibold">{ind.name}</h2>
              <p className="text-gray-600 mt-2">{ind.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
