"use client";

export default function SocialResponsibilityPage() {
  const initiatives = [
    {
      title: "Education for All",
      description:
        "Supporting educational initiatives through scholarships and partnerships with NGOs to ensure equitable access to learning.",
    },
    {
      title: "Sustainability First",
      description:
        "We are committed to minimizing our environmental footprint through green office practices and responsible resource use.",
    },
    {
      title: "Empowering Communities",
      description:
        "Volunteering and funding local development programs to foster innovation, equality, and sustainable growth across our regions.",
    },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Social <span className="text-orange-600">Responsibility</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            We believe that growth means nothing without impact. Our commitment
            to sustainability and community empowerment drives everything we do.
          </p>
        </div>
      </section>

      {/* ===== INITIATIVES SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {initiatives.map((item) => (
            <div
              key={item.title}
              className="p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                <span className="text-orange-600">▸</span> {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
