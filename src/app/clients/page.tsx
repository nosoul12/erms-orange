"use client";
import PartnerCard from "@/components/PartnerCard";
import CTASection from "@/components/CTASection";

export default function ClientsPage() {
  const clients = [
    { name: "Fortune 500" },
    { name: "Global Logistics Leader" },
    { name: "Top Energy Firm" },
    { name: "Healthcare Innovator" },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Clients</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Trusted by over <strong>6000+ enterprises</strong> across{" "}
            <strong>100+ countries</strong> — delivering precise, data-backed
            market intelligence to global leaders.
          </p>
        </div>
      </section>

      {/* ===== CLIENTS GRID SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Global Businesses That{" "}
            <span className="text-orange-600">Trust Us</span>
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
            {clients.map((client) => (
              <div
                key={client.name}
                className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center h-40 text-center"
              >
                <PartnerCard name={client.name} />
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
