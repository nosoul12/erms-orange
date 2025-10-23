"use client";
import CTASection from "@/components/CTASection";

export default function DataInsightsPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Data & <span className="text-orange-600">Insights</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Access granular data, forecasts, and trends across global industries
            — powered by analytics, AI, and human expertise.
          </p>
        </div>
      </section>

      {/* ===== DATA INSIGHTS SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <p className="text-gray-700 text-lg max-w-4xl mx-auto leading-relaxed text-center">
            Our proprietary data platform gives you access to real-time market
            intelligence across 20+ verticals. We integrate economic modeling,
            competitive tracking, and primary research to provide actionable,
            decision-ready insights.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Forecast Dashboards",
                desc: "Interactive dashboards offering five-year forecasts and scenario-based outlooks.",
              },
              {
                title: "Competitor Analytics",
                desc: "Monitor competitor strategies, new product launches, and market positioning.",
              },
              {
                title: "Macro-Economic Data",
                desc: "Stay ahead of global economic indicators influencing your sector.",
              },
            ].map((d) => (
              <div
                key={d.title}
                className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  <span className="text-orange-600">▸</span> {d.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </>
  );
}
