"use client";

import { useState, useEffect } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Ensure form only renders on client after hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("");
    setLoading(true);

    try {
      const baseUrl =
        process.env.NEXT_PUBLIC_BACKEND_URL ||
        "https://erms-backend-tp8f.onrender.com/api";

      const res = await fetch(`${baseUrl}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus(`❌ ${data.message || "Failed to send message."}`);
      }
    } catch (err) {
      console.error("❌ Network error:", err);
      setStatus("⚠️ Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Avoid hydration mismatch
  if (!mounted) return null;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 mt-30 mb-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-900 text-center">
        Contact Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-orange-600 text-white py-2 rounded-lg font-medium transition-all ${
            loading
              ? "opacity-70 cursor-not-allowed"
              : "hover:bg-orange-700 active:scale-[0.98]"
          }`}
        >
          {loading ? "Sending..." : "Submit"}
        </button>
      </form>

      {status && (
        <p
          className={`mt-4 text-center text-sm ${
            status.includes("✅")
              ? "text-green-600"
              : status.includes("⚠️")
              ? "text-yellow-600"
              : "text-red-600"
          }`}
        >
          {status}
        </p>
      )}
    </div>
  );
}
