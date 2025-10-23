import React from "react";

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20 text-slate-800 leading-relaxed bg-white rounded-2xl shadow-sm border border-slate-200 mt-10">
      {/* ===== HEADER ===== */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
        Privacy <span className="text-orange-600">Policy</span>
      </h1>
      <p className="text-gray-500 mb-10">
        Last updated: <strong>October 2025</strong>
      </p>

      {/* ===== INTRO ===== */}
      <p className="text-gray-700 mb-6">
        At <strong className="text-orange-600">Market Analytics Hub</strong>, we
        value your privacy and are committed to protecting your personal
        information. This Privacy Policy outlines how we collect, use, and
        safeguard the information you share with us while using our website and
        services.
      </p>

      {/* ===== SECTION 1 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        1. Information We Collect
      </h2>
      <ul className="list-disc ml-6 space-y-2 text-gray-700">
        <li>
          <strong>Personal Data:</strong> Such as your name, email address,
          phone number, and company details when you contact us or purchase a
          report.
        </li>
        <li>
          <strong>Usage Data:</strong> Information on how you access and use our
          website (e.g., browser type, pages visited, time spent).
        </li>
        <li>
          <strong>Cookies:</strong> We use cookies to improve website
          performance and personalize user experience.
        </li>
      </ul>

      {/* ===== SECTION 2 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc ml-6 space-y-2 text-gray-700">
        <li>To deliver the requested research reports and services.</li>
        <li>To respond to your inquiries or feedback.</li>
        <li>
          To enhance website functionality and user experience through
          analytics.
        </li>
        <li>To send updates or marketing materials (with your consent).</li>
      </ul>

      {/* ===== SECTION 3 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        3. Data Protection
      </h2>
      <p className="text-gray-700">
        We employ industry-standard security measures to safeguard your data
        against unauthorized access, alteration, or destruction. However, no
        online transmission is 100% secure, and we cannot guarantee absolute
        protection.
      </p>

      {/* ===== SECTION 4 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        4. Third-Party Services
      </h2>
      <p className="text-gray-700">
        We may use third-party tools such as analytics and payment gateways that
        have their own privacy policies. Please review those independently.
      </p>

      {/* ===== SECTION 5 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        5. Your Rights
      </h2>
      <ul className="list-disc ml-6 space-y-2 text-gray-700">
        <li>Access, correct, or delete your personal data.</li>
        <li>Withdraw consent for marketing communications.</li>
        <li>Request a copy of the data we hold about you.</li>
      </ul>

      {/* ===== SECTION 6 ===== */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        6. Contact Us
      </h2>
      <p className="text-gray-700">
        For any questions or concerns regarding this Privacy Policy, please
        contact us at{" "}
        <a
          href="mailto:info@marketanalyticshub.com"
          className="text-orange-600 font-medium hover:underline"
        >
          info@marketanalyticshub.com
        </a>
        .
      </p>
    </main>
  );
}
