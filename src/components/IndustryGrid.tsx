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

export default function IndustryGrid() {
  return (
    <section className="bg-white py-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-4 text-slate-900">
          Explore Key Industries
        </h2>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto text-md">
          Discover the core sectors we analyze to provide actionable market
          insights worldwide.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {industries.map((industry) => (
            <Link
              key={industry}
              href={`/industries/${industry.toLowerCase().replace(/ /g, "-")}`}
              className="block bg-white p-4 border rounded-lg shadow-sm hover:shadow-md hover:-translate-y-1 transition text-slate-700"
            >
              <h3 className="font-semibold text-base text-orange-600 mb-1">
                {industry}
              </h3>
              <p className="text-xs text-slate-500">
                Explore insights & reports →
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/industries"
            className="inline-block bg-orange-500 text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-orange-600 transition"
          >
            View All Industries
          </Link>
        </div>
      </div>
    </section>
  );
}
