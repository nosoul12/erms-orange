// ✅ src/app/reports/[slug]/page.tsx
import Link from "next/link";

export default async function ReportDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  // ✅ Direct destructure (no need for Promise in Next.js 15)
  const { slug } = params;

  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "https://erms-backend-tp8f.onrender.com/api";

  let reportData: any = null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // ⏱ timeout safety

    const res = await fetch(`${baseUrl}/reports/${slug}`, {
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text();
      console.error("❌ Fetch failed:", res.status, text);
      throw new Error(`Failed to fetch report (${res.status})`);
    }

    reportData = await res.json();
  } catch (err) {
    console.error("❌ Fetch error:", err);
  }

  // ✅ Defensive guard for missing or invalid data
  if (!reportData?.success || !reportData?.data) {
    return (
      <div className="p-10 text-center text-red-500">
        <h2 className="text-xl font-semibold mb-2">Report not found</h2>
        <p>Backend might be sleeping or the slug doesn’t exist.</p>
        <Link href="/reports" className="text-orange-600 hover:underline mt-4 block">
          ← Back to Reports
        </Link>
      </div>
    );
  }

  // ✅ Extract actual report
  const report = reportData.data;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Title */}
      <h1 className="text-3xl font-bold mb-8 mt-25">{report.title}</h1>

      {/* Image */}
      {report.imageUrl && (
        <div className="overflow-hidden rounded-2xl shadow-md mb-8">
          <img
            src={report.imageUrl}
            alt={report.title}
            className="w-full h-96 object-cover transform hover:scale-105 transition-transform duration-700"
          />
        </div>
      )}

      {/* Description */}
      {report.description && (
        <p className="text-gray-700 text-lg leading-relaxed mb-10">
          {report.description}
        </p>
      )}

      {/* Key Highlights */}
      {Array.isArray(report.keyHighlights) && report.keyHighlights.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-600 mb-3 flex items-center gap-2">
            <span className="h-2 w-2 bg-orange-500 rounded-full"></span>
            Key Highlights
          </h2>
          <ul className="list-disc list-inside space-y-2 text-gray-800 text-base">
            {report.keyHighlights.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Table of Contents */}
      {Array.isArray(report.tableOfContent) && report.tableOfContent.length > 0 && (
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-orange-600 mb-3 flex items-center gap-2">
            <span className="h-2 w-2 bg-orange-500 rounded-full"></span>
            Table of Contents
          </h2>
          <ul className="list-decimal list-inside space-y-2 text-gray-800 text-base">
            {report.tableOfContent.map((item: string, idx: number) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Report Info */}
      <div className="bg-gradient-to-r from-orange-50 via-pink-50 to-orange-50 border border-orange-200 rounded-2xl shadow-sm p-6 hover:shadow-md transition-all duration-300">
        <p className="text-xl font-semibold text-orange-700 mb-1">
          Price: ₹{report.price || "N/A"}
        </p>
        {report.category && (
          <p className="text-gray-700">
            <span className="font-medium text-gray-800">Category:</span>{" "}
            {report.category.name || "N/A"}
          </p>
        )}
        <p className="text-gray-500 mt-1">
          <span className="font-medium text-gray-700">Published on:</span>{" "}
          {report.publishDate
            ? new Date(report.publishDate).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "N/A"}
        </p>
      </div>
    </div>
  );
}
