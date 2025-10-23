"use client";
import CTASection from "@/components/CTASection";

export default function CustomResearchPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tailored <span className="text-orange-600">Research Solutions</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Get insights before anyone else. Our experts craft precise,
            data-backed research customized for your unique business objectives.
          </p>
        </div>
      </section>

      {/* ===== OUR APPROACH SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">
            Our <span className="text-orange-600">Approach</span>
          </h2>

          <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto text-center mb-12">
            Our Custom Research team delivers proprietary insights, advanced
            data models, and strategic intelligence to help your organization
            stay ahead of the curve. Every project is personalized — from
            methodology to execution — ensuring the highest precision and
            relevance.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Data-Driven Analysis",
                desc: "We integrate primary research, secondary data, and advanced analytics to produce actionable intelligence.",
              },
              {
                title: "Expert Collaboration",
                desc: "Partner with domain specialists who bring years of cross-industry experience and local market expertise.",
              },
              {
                title: "Quick Turnaround",
                desc: "Benefit from our agile processes to receive research deliverables rapidly, without compromising quality.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="font-semibold text-xl text-gray-900 mb-3">
                  <span className="text-orange-600">▸</span> {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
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
