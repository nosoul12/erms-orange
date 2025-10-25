"use client";
import TeamCard from "@/components/TeamCard";
import CTASection from "@/components/CTASection";

export default function TeamPage() {
  const team = [
    {
      name: "Aman Manhar",
      role: "Chief Executive Officer",
      image: "/team/aman.jpg",
      description:
        "Aman leads the company’s global operations and strategic direction, ensuring top-quality market intelligence delivery.",
    },
    {
      name: "Tanishq Sharma",
      role: "Head of Research",
      image: "/team/tanishq.jpg",
      description:
        "Tanishq manages the research division, overseeing data accuracy and methodologies across all industry verticals.",
    },
    {
      name: "Yashveer Singh",
      role: "Senior Market Analyst",
      image: "/team/yashveer.jpg",
      description:
        "Yashveer specializes in advanced data modeling and forecasting across emerging markets and technologies.",
    },
    {
      name: "Yash Pratap Singh",
      role: "Director of Business Development",
      image: "/team/yash.jpg",
      description:
        "Yash builds long-term partnerships with global clients and drives innovation in service delivery.",
    },
  ];

  return (
    <>
      {/* ===== HERO / HEADER ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white py-24 text-center ">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-orange-600">Team</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Our leadership combines deep market research expertise with business
            acumen to deliver trusted, data-driven intelligence worldwide.
          </p>
        </div>
      </section>

      {/* ===== TEAM GRID ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
            {team.map((member) => (
              <TeamCard key={member.name} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </>
  );
}
