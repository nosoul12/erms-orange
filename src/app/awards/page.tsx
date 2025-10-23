"use client";

export default function AwardsPage() {
  const awards = [
    { year: 2024, title: "Top 50 Market Research Firms – GlobalData" },
    { year: 2023, title: "ISO 9001 Certified Organization" },
    { year: 2022, title: "Great Place To Work® Recognition" },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Awards & <span className="text-orange-600">Recognition</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Honored globally for our excellence, innovation, and research
            integrity — milestones that reflect our unwavering commitment to
            quality and client trust.
          </p>
        </div>
      </section>

      {/* ===== AWARDS LIST SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          {awards.map((a) => (
            <div
              key={a.title}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 sm:mb-0">
                  <span className="text-orange-600">▸</span> {a.title}
                </h3>
                <p className="text-gray-500 text-sm font-medium">{a.year}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
