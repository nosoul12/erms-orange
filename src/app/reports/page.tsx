// ✅ src/app/reports/page.tsx
import Link from "next/link";

export default async function ReportsPage(props: {
  searchParams: Promise<Record<string, string>>;
}) {
  // ✅ Await searchParams before using
  const searchParams = await props.searchParams;

  const baseUrl =
    process.env.NEXT_PUBLIC_BACKEND_API_URL || "http://localhost:3007/api";

  let reportData: any = null;
  try {
    const query = new URLSearchParams(searchParams);
    const res = await fetch(`${baseUrl}/reports?${query.toString()}`, {
      cache: "no-store",
    });

    if (res.ok) {
      reportData = await res.json();
    } else {
      console.error("Failed to fetch reports:", res.status);
    }
  } catch (err) {
    console.error("Error fetching reports:", err);
  }

  if (!reportData?.success || !reportData?.data) {
    return (
      <div className="p-8 text-center text-red-500">
        <h2 className="text-xl font-semibold mb-2">Failed to load reports</h2>
        <p>Check backend connection or API route configuration.</p>
      </div>
    );
  }

  const { pagination, data } = reportData;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-semibold mb-4">Reports</h1>
      <p className="mb-6 text-gray-600">
        Total Reports: {pagination?.totalReports ?? 0}
      </p>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((report: any) => (
          <li
            key={report._id}
            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
          >
            <Link href={`/reports/${report.slug}`}>
              <h2 className="text-lg font-semibold mb-2 text-orange-600 hover:underline">
                {report.title}
              </h2>
            </Link>
            <p className="text-gray-700 text-sm line-clamp-3">
              {report.summary}
            </p>
            {report.imageUrl && (
              <img
                src={report.imageUrl}
                alt={report.title}
                className="mt-3 w-full h-40 object-cover rounded-md"
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
