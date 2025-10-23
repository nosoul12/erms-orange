"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function ReportDetailsPage() {
  const { slug } = useParams();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    if (!slug) return;
    fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/reports/${slug}`)
      .then((res) => res.json())
      .then((data) => setReport(data))
      .catch((err) => console.error("Error loading report:", err));
  }, [slug]);

  if (!report)
    return (
      <div className="flex justify-center items-center h-screen text-slate-500">
        Loading report...
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto py-20 px-6">
      <h1 className="text-4xl font-bold mb-6">{report.title}</h1>
      <p className="text-slate-500 mb-6">{report.category}</p>
      <img
        src={report.image || "/placeholder.jpg"}
        alt={report.title}
        className="w-full h-80 object-cover rounded-lg mb-6"
      />
      <p className="text-lg leading-relaxed mb-6">{report.content}</p>

      <p className="font-bold text-blue-700 text-xl mb-6">
        Price: ${report.price}
      </p>

      <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-medium hover:bg-blue-800 transition">
        Buy This Report
      </button>
    </div>
  );
}
