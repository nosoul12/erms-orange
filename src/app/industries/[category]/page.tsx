"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ReportCard from "@/components/ReportCard";

export default function CategoryPage() {
  const { category } = useParams();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    if (!category) return;
    fetch(
      `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/reports/category/${category}`
    )
      .then((res) => res.json())
      .then((data) => setReports(data))
      .catch((err) => console.error("Error loading category reports:", err));
  }, [category]);

  const categoryTitle = category
    ?.toString()
    .replace(/-/g, " ")
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return (
    <main className="bg-slate-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* ===== PAGE HEADER ===== */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-8 capitalize">
          {categoryTitle} <span className="text-orange-600">Reports</span>
        </h1>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-16 leading-relaxed">
          Explore in-depth market insights, forecasts, and intelligence reports
          covering the <strong>{categoryTitle}</strong> sector.
        </p>

        {/* ===== REPORT GRID ===== */}
        {reports.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No reports found in this category.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {reports.map((report: any) => (
              <ReportCard key={report._id} report={report} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
