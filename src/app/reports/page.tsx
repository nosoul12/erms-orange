import Link from "next/link";

export default async function ReportsPage({
  searchParams,
}: {
  searchParams?: Record<string, any>;
}) {
  let reportData: any = null;

  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "https://erms-backend-tp8f.onrender.com/api";

  try {
    // ✅ Safely handle query params — remove non-string or Symbol values
    const safeParams: Record<string, string> = {};
    if (searchParams && typeof searchParams === "object") {
      for (const [key, value] of Object.entries(searchParams)) {
        if (typeof value === "string") safeParams[key] = value;
      }
    }

    const query = new URLSearchParams(safeParams).toString();

    // ✅ Timeout safety (Render cold start protection)
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);

    const res = await fetch(`${baseUrl}/reports?${query}`, {
      cache: "no-store",
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      const text = await res.text();
      console.error("❌ Fetch failed:", res.status, text);
      throw new Error(`Failed to fetch reports (${res.status})`);
    }

    reportData = await res.json();
  } catch (err) {
    console.error("❌ Error fetching reports:", err);
  }

  // ✅ Handle backend or data failure gracefully
  if (!reportData?.success || !Array.isArray(reportData?.data)) {
    return (
      <div className="p-10 text-center text-red-500">
        <h2 className="text-xl font-semibold mb-2">Failed to load reports</h2>
        <p>
          Could not reach backend at{" "}
          <code>https://erms-backend-tp8f.onrender.com/api</code>.
        </p>
      </div>
    );
  }

  const { data } = reportData;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8 mt-25 text-gray-900">
        Market Research Reports
      </h1>

      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data.map(
          (report: {
            _id: string;
            slug: string;
            title: string;
            summary?: string;
            imageUrl?: string;
          }) => (
            <li
              key={report._id}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100"
            >
              <Link href={`/reports/${report.slug}`}>
                {report.imageUrl && (
                  <div className="overflow-hidden">
                    <img
                      src={report.imageUrl}
                      alt={report.title}
                      className="w-full h-52 object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                )}

                <div className="p-6">
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                    {report.title}
                  </h2>

                  {report.summary && (
                    <p className="text-gray-600 text-sm mt-2 line-clamp-3">
                      {report.summary}
                    </p>
                  )}
                </div>

                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-orange-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>
            </li>
          )
        )}
      </ul>

      {data.length === 0 && (
        <div className="text-center text-gray-500 mt-16">
          <p>No reports available at the moment.</p>
        </div>
      )}
    </div>
  );
}
