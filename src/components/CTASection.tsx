import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-orange-50 text-slate-800 py-12">
      <div className="max-w-6xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 leading-snug">
          Tailor-made Market Intelligence Solutions <br /> Designed for Your
          Business Growth
        </h2>

        <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
          Our data-driven research frameworks deliver precision, depth, and
          actionable insights. Whether you’re a global enterprise or an emerging
          startup, we align our intelligence with your objectives — helping you
          make informed decisions faster.
        </p>

        <p className="text-slate-600 max-w-3xl mx-auto text-lg leading-relaxed">
          From competitive benchmarking and forecasting to niche market
          analysis, our experts provide clarity in complexity. Let’s collaborate
          to unlock your business potential.
        </p>

        <div className="pt-4">
          <Link
            href="/contact"
            className="inline-block bg-orange-500 text-white px-10 py-3 rounded-lg font-medium hover:bg-orange-600 transition shadow-sm hover:shadow-md"
          >
            Talk To Our Analysts
          </Link>
        </div>
      </div>
    </section>
  );
}
