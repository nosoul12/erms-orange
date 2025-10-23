"use client";

const faqs = [
  {
    q: "What industries do you cover?",
    a: "We cover over 20 major verticals including healthcare, energy, technology, and automotive.",
  },
  {
    q: "Can I request a custom report?",
    a: "Yes! Our custom research team tailors solutions for your exact business needs.",
  },
  {
    q: "How do I get a sample report?",
    a: "Each report page includes a 'Download Sample' option. You can also contact our team directly for access.",
  },
];

export default function FAQPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-orange-600">Questions</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Find answers to the most common questions about our reports,
            research services, and processes.
          </p>
        </div>
      </section>

      {/* ===== FAQ SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {faq.q}
              </h3>
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
