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
      <h1 className="text-3xl font-bold mb-8 mt-25">Industries We Cover</h1>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {industries.map((ind) => (
          <Link key={ind._id} href={`/industries/${ind.slug}`}>
            <div className="group relative overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer">
              <div className="overflow-hidden">
                <img
                  src={ind.thumbnailUrl}
                  alt={ind.name}
                  className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-gray-800 group-hover:text-orange-600 transition-colors duration-300">
                  {ind.name}
                </h2>
                <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                  {ind.description}
                </p>
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
