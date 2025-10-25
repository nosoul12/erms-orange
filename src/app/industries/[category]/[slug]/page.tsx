"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchAPI } from "../../../../../lib/utils";

export default function ReportDetailsPage() {
  const { slug } = useParams();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    fetchAPI(`/reports/${slug}`)
      .then((res) => {
        setReport(res.report);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading report:", err);
        setLoading(false);
      });
  }, [slug]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen text-slate-500">
        Loading report...
      </div>
    );

  if (!report)
    return (
      <div className="flex justify-center items-center h-screen text-slate-500">
        Report not found.
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      {/* ===== TITLE ===== */}
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
        {report.title}
      </h1>

      {/* ===== CATEGORY ===== */}
      {report.category && (
        <p className="text-orange-600 font-semibold mb-6 capitalize">
          {report.category.name}
        </p>
      )}

      {/* ===== IMAGE ===== */}
      <img
        src={report.imageUrl || "/placeholder.jpg"}
        alt={report.title}
        className="w-full h-80 object-cover rounded-lg shadow mb-8"
      />

      {/* ===== SUMMARY ===== */}
      {report.summary && (
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          {report.summary}
        </p>
      )}

      {/* ===== KEY HIGHLIGHTS ===== */}
      {report.keyHighlights?.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Key Highlights
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            {report.keyHighlights.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* ===== TABLE OF CONTENT ===== */}
      {report.tableOfContent?.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Table of Contents
          </h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            {report.tableOfContent.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        </div>
      )}

      {/* ===== PRICE ===== */}
      {report.price && (
        <p className="font-bold text-orange-600 text-2xl mb-6">
          Price: ${report.price}
        </p>
      )}

      {/* ===== BUY BUTTON ===== */}
      <button className="px-8 py-3 bg-orange-600 text-white rounded-lg font-medium hover:bg-orange-700 transition">
        Buy This Report
      </button>
    </div>
  );
}
