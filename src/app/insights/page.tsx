"use client";
import BlogCard from "@/components/BlogCard";

export default function InsightsPage() {
  const blogs = [
    {
      title: "The Future of AI in Manufacturing",
      date: "Oct 2025",
      excerpt:
        "AI and automation are reshaping the industrial landscape worldwide.",
      slug: "ai-manufacturing",
    },
    {
      title: "Renewable Energy Market Outlook 2025",
      date: "Sept 2025",
      excerpt:
        "A comprehensive analysis of global renewable energy trends and policies.",
      slug: "renewable-energy",
    },
    {
      title: "E-commerce and Supply Chain 2030",
      date: "Aug 2025",
      excerpt:
        "Exploring the evolution of global retail logistics and fulfillment.",
      slug: "ecommerce-supplychain",
    },
  ];

  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Insights & <span className="text-orange-600">Analysis</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Expert research, industry perspectives, and forward-looking market
            commentary across emerging global sectors.
          </p>
        </div>
      </section>

      {/* ===== BLOG GRID ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Latest <span className="text-orange-600">Insights</span>
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {blogs.map((b) => (
              <div
                key={b.slug}
                className="transform transition duration-300 hover:-translate-y-2 hover:shadow-xl rounded-2xl"
              >
                <BlogCard blog={b} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
