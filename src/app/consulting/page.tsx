"use client";
import CTASection from "@/components/CTASection";

export default function ConsultingPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Consulting <span className="text-orange-600">Services</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Strategic advisory to help organizations accelerate growth, navigate
            disruption, and make confident business decisions with data-backed
            insights.
          </p>
        </div>
      </section>

      {/* ===== WHAT WE OFFER SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              What <span className="text-orange-600">We Offer</span>
            </h2>
            <ul className="space-y-4 text-gray-700 leading-relaxed">
              <li>✔ Market entry strategy and feasibility studies</li>
              <li>✔ Partner evaluation and supply chain insights</li>
              <li>✔ Growth opportunity identification</li>
              <li>✔ M&A and joint venture screening</li>
            </ul>
          </div>

          {/* Right Column - Visual Placeholder */}
          <div className="bg-gradient-to-tr from-orange-100 via-white to-orange-50 h-64 md:h-80 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center text-gray-500 text-sm italic">
            Visual or illustration area
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </>
  );
}
