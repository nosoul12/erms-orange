"use client";

import { useState } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import IndustryGrid from "@/components/IndustryGrid";
import CTASection from "@/components/CTASection";
import PartnerCard from "@/components/PartnerCard";
import BlogCard from "@/components/BlogCard";
import { PlusCircle } from "lucide-react";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  const partners = [
    { name: "Fortune 500" },
    { name: "Global Reach" },
    { name: "6000+ Clients" },
    { name: "Trusted by Leaders" },
  ];

  const blogs = [
    {
      title: "The Future of AI in Healthcare",
      date: "Oct 2025",
      excerpt:
        "Explore how AI is reshaping diagnostics, patient care, and global health systems.",
      slug: "ai-in-healthcare",
    },
    {
      title: "Top 5 Renewable Energy Markets 2025",
      date: "Sept 2025",
      excerpt:
        "An in-depth look into the global shift toward sustainable power sources.",
      slug: "renewable-energy-markets",
    },
    {
      title: "Emerging Trends in Consumer Goods",
      date: "Aug 2025",
      excerpt:
        "How consumer preferences are driving changes in global manufacturing.",
      slug: "consumer-goods-trends",
    },
  ];

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative bg-gradient-to-b from-orange-100 via-white to-white text-gray-900 pt-[80px] pb-40">
        {/* pt-[80px] ensures hero content appears just below fixed navbar */}
        <div className="max-w-7xl mx-auto px-6 text-center space-y-8 pt-50">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Precise Market <span className="text-orange-600">Intelligence</span>{" "}
            and Advisory.
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            25,647 reports across 100+ industry segments exhaustively covered.
          </p>
          <div className="mt-8 flex justify-center">
            <SearchBar onSearch={handleSearch} />
          </div>
          {searchTerm && (
            <p className="text-gray-500 text-sm mt-3">
              Showing results for:{" "}
              <span className="font-semibold text-orange-600">
                {searchTerm}
              </span>
            </p>
          )}
        </div>
      </section>

      {/* ================= INDUSTRIES SECTION ================= */}
      <IndustryGrid />
      {/* ================= CLIENTS SECTION ================= */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Clients</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-base md:text-lg">
            Providing insights to <strong>6000+ enterprises</strong> across{" "}
            <strong>100+ countries</strong>.
          </p>

          {/* This div will contain your scrolling logos */}
          <div className="relative w-full overflow-hidden py-4">
            {/* This inner div will be animated for continuous scroll */}
            {/* The 'partners' array must be defined in your component state or props */}
            <div className="flex animate-scroll whitespace-nowrap">
              {/* Duplicate the logos to create a seamless infinite scroll effect */}
              {Array(2)
                .fill(partners)
                .flat()
                .map((partner, index) => (
                  <div
                    key={`${partner.name}-${index}`}
                    className="flex-shrink-0 mx-8 opacity-70 hover:opacity-100 transition-opacity duration-300"
                  >
                    <img
                      src={partner.imageUrl} // Use the actual image URL
                      alt={partner.name}
                      className="h-12 object-contain" // Adjust height as needed
                    />
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* This style block is for styled-jsx (used in Next.js) */}
        <style jsx>{`
          @keyframes scroll {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            } /* Scrolls half the total width of duplicated logos */
          }
          .animate-scroll {
            animation: scroll 30s linear infinite; /* Adjust duration for speed */
          }
        `}</style>
      </section>
      {/* ================= WHY US SECTION ================= */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Choose the <span className="text-orange-600">Market Research</span>{" "}
            services you need
          </h2>

          {/* Underline */}
          <div className="w-16 h-1 bg-orange-500 mx-auto mb-6 rounded-full" />

          {/* Subtext */}
          <p className="text-slate-600 max-w-3xl mx-auto mb-12 leading-relaxed">
            Our market research strategies cover every stage of the growth
            journey — from opportunity analysis to actionable insights. We
            combine qualitative and quantitative data to help businesses make
            informed, confident decisions.
          </p>

          {/* Service Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="text-orange-600 mb-3">
                <PlusCircle size={26} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                Audience Targeting
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Identify and engage the right audience segments with
                precision-driven research insights and advanced data modeling.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="text-orange-600 mb-3">
                <PlusCircle size={26} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                Competitive Intelligence
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Stay ahead of the market with in-depth competitor benchmarking,
                emerging trends analysis, and strategic foresight.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-left hover:shadow-md hover:-translate-y-1 transition-all duration-300">
              <div className="text-orange-600 mb-3">
                <PlusCircle size={26} />
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                Retargeting & Growth Campaigns
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Reconnect with your audience through targeted growth campaigns
                and personalized strategies that drive higher ROI.
              </p>
            </div>
          </div>

          {/* CTA Link */}
          <div className="mt-12">
            <Link
              href="/services"
              className="inline-block text-orange-600 font-medium hover:underline text-lg"
            >
              View All Services →
            </Link>
          </div>
        </div>
      </section>

      {/* ================= BLOG / INSIGHTS SECTION ================= */}
      <section className="bg-orange-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-10">
            Latest <span className="text-orange-600">Insights</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog.slug}
                className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl rounded-2xl"
              >
                <BlogCard blog={blog} />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/insights"
              className="inline-block text-orange-600 font-semibold text-lg hover:text-orange-700 transition"
            >
              View All Insights →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#111827] mb-12">
            Why Choose <span className="text-orange-600">Us?</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            {/* Card 1 */}
            <div className="p-8 bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-xl  hover:-translate-y-2 transition duration-300">
              <h3 className="font-semibold text-xl mb-3 text-[#111827] group-hover:text-orange-600">
                Verified Data & Experts
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Purchase reports with confidence. Our data is sourced from
                vetted analysts and industry experts covering 100+ sectors.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <h3 className="font-semibold text-xl mb-3 text-[#111827] group-hover:text-orange-600">
                Global & Regional Insights
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Navigate international markets. Get region-specific perspectives
                and granular data from our global intelligence network.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 bg-white rounded-2xl border border-orange-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300">
              <h3 className="font-semibold text-xl mb-3 text-[#111827] group-hover:text-orange-600">
                Instant Report Access
              </h3>
              <p className="text-gray-600 leading-relaxed">
                No waiting. Your purchased reports are available for immediate
                download. Get the data you need, right when you need it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <CTASection />
    </>
  );
}
