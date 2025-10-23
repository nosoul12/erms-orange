import Link from "next/link";

interface ReportCardProps {
  report: {
    _id: string | number;
    title: string;
    industry: string;
    price: number;
  };
}

export default function ReportCard({ report }: ReportCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
      {/* Thumbnail / Placeholder */}
      <div className="h-40 bg-gradient-to-br from-orange-100 via-white to-orange-50 rounded-xl mb-5"></div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {report.title}
      </h3>

      {/* Industry */}
      <p className="text-sm text-gray-600 mb-4">{report.industry}</p>

      {/* Price + Button */}
      <div className="flex justify-between items-center">
        <span className="text-orange-600 font-bold text-base">
          ${report.price}
        </span>
        <Link
          href={`/reports/${report._id}`}
          className="px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
