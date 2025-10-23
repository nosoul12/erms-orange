import React from "react";

export default function TermsAndConditionsPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20 text-slate-800 leading-relaxed bg-white rounded-2xl shadow-sm border border-slate-200 mt-10">
      {/* Header */}
      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
        Terms & <span className="text-orange-600">Conditions</span>
      </h1>

      <p className="text-gray-500 mb-10">
        Last updated: <strong>October 2025</strong>
      </p>

      {/* Section 1 */}
      <p className="text-gray-700 mb-6">
        Welcome to{" "}
        <strong className="text-orange-600">Market Analytics Hub</strong>. By
        accessing or using our website and services, you agree to comply with
        these Terms and Conditions. Please read them carefully before
        proceeding.
      </p>

      {/* Section 2 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        1. Use of Our Services
      </h2>
      <p className="text-gray-700">
        Our reports, content, and insights are intended solely for business
        research and informational purposes. Unauthorized reproduction,
        distribution, or resale of our material is strictly prohibited.
      </p>

      {/* Section 3 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        2. Intellectual Property
      </h2>
      <p className="text-gray-700">
        All content on this website, including reports, graphics, and branding,
        is the intellectual property of{" "}
        <strong className="text-orange-600">Market Analytics Hub</strong>. You
        may not reproduce or reuse content without written permission.
      </p>

      {/* Section 4 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        3. Purchases & Payments
      </h2>
      <p className="text-gray-700">
        All report purchases are final. Once a digital report has been delivered
        or accessed, refunds are not available. Please review product details
        carefully before purchase.
      </p>

      {/* Section 5 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        4. Disclaimer
      </h2>
      <p className="text-gray-700">
        The information in our reports is provided for informational purposes
        only. While every effort is made to ensure accuracy,
        <strong className="text-orange-600"> Market Analytics Hub</strong> does
        not guarantee results or assume liability for business decisions based
        on our content.
      </p>

      {/* Section 6 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        5. Limitation of Liability
      </h2>
      <p className="text-gray-700">
        Under no circumstances shall we be liable for any direct, indirect, or
        consequential damages arising from the use or inability to use our
        services or materials.
      </p>

      {/* Section 7 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        6. Governing Law
      </h2>
      <p className="text-gray-700">
        These Terms and Conditions shall be governed by and construed in
        accordance with the laws of <strong>India</strong>. Any disputes shall
        be subject to the exclusive jurisdiction of the courts in{" "}
        <strong>Hyderabad, Telangana</strong>.
      </p>

      {/* Section 8 */}
      <h2 className="text-2xl font-semibold mt-10 mb-3 text-gray-900">
        7. Contact Us
      </h2>
      <p className="text-gray-700">
        For questions about these Terms, please reach out to us at{" "}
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
