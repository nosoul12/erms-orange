"use client";

import Link from "next/link";

const industries = [
  "Aerospace & Defense",
  "Agriculture",
  "Automotive",
  "Chemicals & Materials",
  "Consumer Goods and Services",
  "Energy & Power",
  "Financial Services",
  "Food & Beverage",
  "Healthcare",
  "Logistics",
  "Retail",
  "Technology, Media and Telecom",
];

export default function IndustriesPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore <span className="text-orange-600">Industry Segments</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover comprehensive research and insights across every major
            global industry. Choose your segment to explore detailed market
            intelligence.
          </p>
        </div>
      </section>

      {/* ===== INDUSTRY GRID ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {industries.map((industry) => (
              <Link
                key={industry}
                href={`/industries/${industry
                  .toLowerCase()
                  .replace(/ /g, "-")
                  .replace(/&/g, "and")}`}
                className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center font-semibold text-gray-900 hover:text-orange-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                {industry}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
