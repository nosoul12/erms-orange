"use client";

export default function ContactPage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-orange-100 via-white to-white text-center py-24">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Contact <span className="text-orange-600">Us</span>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Have questions or need a custom research consultation? Our team is
            here to help you with the insights you need.
          </p>
        </div>
      </section>

      {/* ===== CONTACT FORM SECTION ===== */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-4xl mx-auto px-6 bg-white p-10 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Send Us a Message
          </h2>

          <form className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block mb-2 font-medium text-gray-800">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-slate-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block mb-2 font-medium text-gray-800">
                Email Address
              </label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full border border-slate-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block mb-2 font-medium text-gray-800">
                Message
              </label>
              <textarea
                placeholder="How can we help you?"
                className="w-full border border-slate-300 px-4 py-3 rounded-lg h-32 resize-none focus:ring-2 focus:ring-orange-500 outline-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-orange-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
