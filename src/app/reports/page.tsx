"use client";

import { useState } from "react";
import ReportCard from "@/components/ReportCard";

const mockReports = [
  {
    _id: "1",
    title: "Global AI in Manufacturing Market 2024",
    industry: "Manufacturing",
    price: 4999,
  },
  {
    _id: "2",
    title: "Global Automotive Sensors Market 2024",
    industry: "Automotive",
    price: 3999,
  },
  {
    _id: "3",
    title: "Renewable Energy Storage Market 2025",
    industry: "Energy & Power",
    price: 5999,
  },
  {
    _id: "4",
    title: "Healthcare Robotics Market 2025",
    industry: "Healthcare",
    price: 4999,
  },
  {
    _id: "5",
    title: "Food Packaging Materials Market 2024",
    industry: "Packaging",
    price: 2999,
  },
  {
    _id: "6",
    title: "AI in Retail Market 2025",
    industry: "Retail",
    price: 3999,
  },
];

const industries = [
  "All",
  "Manufacturing",
  "Automotive",
  "Energy & Power",
  "Healthcare",
  "Packaging",
  "Retail",
];

export default function ReportsPage() {
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [search, setSearch] = useState("");

  const filteredReports = mockReports.filter((r) => {
    const matchesIndustry =
      selectedIndustry === "All" || r.industry === selectedIndustry;
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <main className="bg-slate-50 min-h-screen py-20">
      {/* ===== HERO SECTION ===== */}
      <section className="text-center mb-16 px-6">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Market <span className="text-orange-600">Research Reports</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
          Explore our extensive collection of research reports across diverse
          industries to gain actionable insights and data-driven perspectives.
        </p>
      </section>

      {/* ===== MAIN CONTENT WRAPPER ===== */}
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-10">
        {/* ===== SIDEBAR FILTER ===== */}
        <aside className="hidden md:block w-64 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 h-fit sticky top-28">
          <h3 className="font-semibold mb-4 text-gray-900 text-lg">
            Filter By
          </h3>
          <div className="space-y-6">
            {/* Industry Filter */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700 text-sm uppercase tracking-wide">
                Industry
              </h4>
              <div className="flex flex-col gap-2 text-sm">
                {industries.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => setSelectedIndustry(ind)}
                    className={`text-left rounded-md px-2 py-1 transition-all ${
                      selectedIndustry === ind
                        ? "text-orange-600 font-semibold bg-orange-50"
                        : "text-gray-700 hover:text-orange-600"
                    }`}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700 text-sm uppercase tracking-wide">
                Price Range
              </h4>
              <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500">
                <option>All</option>
                <option>Under $3000</option>
                <option>$3000 - $5000</option>
                <option>Above $5000</option>
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <h4 className="font-medium mb-2 text-gray-700 text-sm uppercase tracking-wide">
                Publish Date
              </h4>
              <select className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500">
                <option>All Time</option>
                <option>Last 6 Months</option>
                <option>Last 12 Months</option>
              </select>
            </div>
          </div>
        </aside>

        {/* ===== REPORTS CONTENT ===== */}
        <section className="flex-1">
          {/* Search and Sort */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <input
              type="text"
              placeholder="Search for reports, keywords, or industries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full md:w-1/2 border border-slate-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
            />
            <select className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500">
              <option>Sort By: Latest</option>
              <option>Sort By: Price (Low to High)</option>
              <option>Sort By: Price (High to Low)</option>
            </select>
          </div>

          {/* Reports Grid */}
          {filteredReports.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredReports.map((report) => (
                <ReportCard key={report._id} report={report} />
              ))}
            </div>
          ) : (
            <p className="text-gray-600 mt-16 text-center text-lg">
              No reports found matching your filters.
            </p>
          )}

          {/* Pagination */}
          <div className="flex justify-center mt-12 gap-3">
            {[1, 2, 3, 4].map((num) => (
              <button
                key={num}
                className="px-4 py-2 border border-slate-300 rounded-lg text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition"
              >
                {num}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
