"use client";
import CTASection from "@/components/CTASection";

export default function CareersPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Careers <span className="text-orange-600">& Opportunities</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Join a global team passionate about data, research, and innovation.
            Shape the future of market intelligence with us.
          </p>
        </div>
      </section>

      {/* ===== JOB LISTINGS SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-gray-800">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Current <span className="text-orange-600">Openings</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                title: "Research Analyst – Healthcare",
                location: "Hyderabad, India",
                desc: "Conduct in-depth market forecasting and trend analysis within healthcare and life sciences sectors.",
              },
              {
                title: "Business Development Executive",
                location: "Remote",
                desc: "Drive strategic partnerships and connect organizations with high-value research and consulting solutions.",
              },
            ].map((job) => (
              <div
                key={job.title}
                className="bg-white p-8 border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="font-semibold text-xl text-gray-900 mb-2">
                  <span className="text-orange-600">▸</span> {job.title}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{job.location}</p>
                <p className="text-gray-700 leading-relaxed mb-5">{job.desc}</p>
                <button className="bg-orange-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition">
                  Apply Now
                </button>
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
