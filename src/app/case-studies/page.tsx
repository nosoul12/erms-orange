"use client";

export default function CaseStudiesPage() {
  const studies = [
    {
      title: "Transforming Logistics for a Global Retail Chain",
      result:
        "Achieved 25% cost reduction through advanced supply chain optimization and predictive analytics.",
    },
    {
      title: "Energy Sector Client Accelerates Market Entry",
      result:
        "Delivered actionable insights that reduced time-to-market by 40%, ensuring faster growth in emerging regions.",
    },
    {
      title: "Healthcare Innovation Through Data",
      result:
        "Enabled AI-driven diagnostics to improve early disease detection and patient outcomes.",
    },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Case <span className="text-orange-600">Studies</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Discover how our research and consulting expertise have driven
            measurable business impact across global industries.
          </p>
        </div>
      </section>

      {/* ===== CASE STUDIES SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {studies.map((study) => (
            <div
              key={study.title}
              className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-orange-600">▸</span> {study.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{study.result}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
