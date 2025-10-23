"use client";
import CTASection from "@/components/CTASection";

export default function SubscriptionPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Subscription <span className="text-orange-600">Plans</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Get continuous access to our complete research library, premium
            insights, and exclusive data tools for your business growth.
          </p>
        </div>
      </section>

      {/* ===== PLANS SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          {[
            {
              name: "Starter",
              price: "$499 / year",
              features: [
                "10 research reports",
                "Email support",
                "Basic insights access",
              ],
              highlight: false,
            },
            {
              name: "Professional",
              price: "$999 / year",
              features: [
                "50 research reports",
                "Priority support",
                "Custom data access",
              ],
              highlight: true,
            },
            {
              name: "Enterprise",
              price: "Custom Quote",
              features: [
                "Unlimited access",
                "Dedicated analyst team",
                "Custom dashboards",
              ],
              highlight: false,
            },
          ].map((plan) => (
            <div
              key={plan.name}
              className={`p-8 rounded-2xl border ${
                plan.highlight
                  ? "border-orange-400 bg-white shadow-xl scale-[1.03]"
                  : "border-slate-200 bg-white shadow-sm"
              } hover:shadow-xl hover:-translate-y-2 transition-all duration-300 text-center`}
            >
              <h3
                className={`text-2xl font-bold mb-2 ${
                  plan.highlight ? "text-orange-600" : "text-gray-900"
                }`}
              >
                {plan.name}
              </h3>
              <p className="text-gray-500 mb-6 font-medium">{plan.price}</p>

              <ul className="text-gray-600 space-y-2 mb-8 text-sm">
                {plan.features.map((f) => (
                  <li key={f}>✔ {f}</li>
                ))}
              </ul>

              <button
                className={`px-6 py-3 rounded-lg text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-orange-600 text-white hover:bg-orange-700"
                    : "bg-gray-900 text-white hover:bg-gray-800"
                }`}
              >
                {plan.name === "Enterprise" ? "Contact Sales" : "Subscribe Now"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <CTASection />
    </>
  );
}
