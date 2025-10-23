"use client";
import PartnerCard from "@/components/PartnerCard";

export default function PartnersPage() {
  const partners = [
    { name: "ESOMAR" },
    { name: "D&B D-U-N-S®" },
    { name: "ISO Certified" },
    { name: "Great Place to Work®" },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Partners</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Collaborating with globally recognized organizations to uphold
            integrity, quality, and excellence in market intelligence.
          </p>
        </div>
      </section>

      {/* ===== PARTNERS GRID ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          {partners.map((p) => (
            <div
              key={p.name}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex items-center justify-center h-40 text-center"
            >
              <PartnerCard name={p.name} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
