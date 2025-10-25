// ✅ src/app/reports/[slug]/page.tsx
import Link from "next/link";

export default async function ReportDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // ✅ MUST await params in Next.js 15
  const { slug } = await params;

  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:3007/api";

  let reportData: any = null;

  try {
    const res = await fetch(`${baseUrl}/reports/${slug}`, {
      cache: "no-store",
    });
    const text = await res.text(); // log raw response to debug
    console.log("🧩 Raw report response:", text);
    reportData = JSON.parse(text);
  } catch (err) {
    console.error("❌ Fetch error:", err);
  }

  // ✅ Defensive guard for missing data
  if (!reportData?.success || !reportData?.data) {
    return (
      <div className="p-10 text-center text-red-500">
        <h2 className="text-xl font-semibold mb-2">Report not found</h2>
        <p>Make sure the backend is running and the slug exists in MongoDB.</p>
        <Link
          href="/reports"
          className="mt-4 inline-block text-orange-600 underline"
        >
          ← Back to Reports
        </Link>
      </div>
    );
  }

  // ✅ Access report correctly (controller returns { data: report })
  const report = reportData.data;

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{report.title}</h1>

      {report.imageUrl && (
        <img
          src={report.imageUrl}
          alt={report.title}
          className="w-full h-80 object-cover rounded-lg mb-6"
        />
      )}

      <p className="text-gray-700 mb-6">{report.description}</p>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-orange-600 mb-2">
          Key Highlights
        </h2>
        <ul className="list-disc list-inside text-gray-800">
          {report.keyHighlights?.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-orange-600 mb-2">
          Table of Contents
        </h2>
        <ul className="list-decimal list-inside text-gray-800">
          {report.tableOfContent?.map((item: string, idx: number) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mt-6">
        <p className="text-lg font-semibold text-orange-700">
          Price: ₹{report.price}
        </p>
        {report.category && (
          <p className="text-gray-600 mt-1">
            Category: {report.category.name || "N/A"}
          </p>
        )}
        <p className="text-gray-500 mt-1">
          Published on:{" "}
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
