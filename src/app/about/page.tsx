"use client";
import CTASection from "@/components/CTASection";

export default function AboutPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-orange-600">Us</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Delivering precise market intelligence and actionable research
            insights since <strong>2014</strong>.
          </p>
        </div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-gray-800 space-y-16">
          {/* Who We Are */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Who <span className="text-orange-600">We Are</span>
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-4xl">
              We are a data-driven market research and advisory firm dedicated
              to providing reliable insights that power informed business
              decisions. With a global network spanning{" "}
              <strong>100+ countries</strong> and over{" "}
              <strong>6000+ enterprise clients</strong>, we specialize in
              transforming complex data into clear, strategic intelligence that
              drives growth, innovation, and competitive advantage.
            </p>
          </div>

          {/* Our Mission */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our <span className="text-orange-600">Mission</span>
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-4xl">
              Our mission is to simplify complex market landscapes by delivering
              research-driven clarity and foresight. We help organizations stay
              ahead of disruption through actionable intelligence, emerging
              trend analysis, and comprehensive industry coverage — enabling
              smarter, faster, and more confident decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </>
  );
}
