"use client";

export default function MediaPage() {
  const pressReleases = [
    {
      title: "Market Insights Launches AI-Powered Data Platform",
      date: "Sept 2025",
      link: "#",
    },
    {
      title: "Interview: CEO on Global Market Forecast 2026",
      date: "Aug 2025",
      link: "#",
    },
    {
      title: "Featured in Tech Times: Emerging Market Trends",
      date: "July 2025",
      link: "#",
    },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Media & <span className="text-orange-600">Press</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Explore the latest press releases, interviews, and news mentions
            about our insights, leadership, and global initiatives.
          </p>
        </div>
      </section>

      {/* ===== PRESS RELEASES SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          {pressReleases.map((media) => (
            <div
              key={media.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {media.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4">{media.date}</p>
              <a
                href={media.link}
                className="inline-block text-orange-600 font-medium text-sm hover:underline"
              >
                Read More →
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
