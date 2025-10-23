"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Linkedin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 pt-16 pb-10  border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-10">
        {/* Brand Section */}
        <div className="col-span-2">
          <h2 className="text-2xl font-bold text-white">
            ER<span className="text-orange-500">MS</span>
          </h2>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Providing precise market intelligence and advisory across 100+
            industries and 25,000+ reports.
          </p>
          <div className="mt-4 flex items-center gap-3 text-sm text-slate-400">
            <MapPin size={16} />
            <span>11th Floor, Rajapushpa Summit, Hyderabad, India</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-sm text-slate-400">
            <Phone size={16} />
            <span>+1 617-765-2493</span>
          </div>
          <div className="mt-2 flex items-center gap-3 text-sm text-slate-400">
            <Mail size={16} />
            <span>info@marketanalyticshub.com</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="hover:text-orange-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-orange-400 transition">
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/clients"
                className="hover:text-orange-400 transition"
              >
                Our Clients
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-orange-400 transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-white font-semibold mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/reports"
                className="hover:text-orange-400 transition"
              >
                Reports
              </Link>
            </li>
            <li>
              <Link
                href="/case-studies"
                className="hover:text-orange-400 transition"
              >
                Case Studies
              </Link>
            </li>
            <li>
              <Link
                href="/insights"
                className="hover:text-orange-400 transition"
              >
                Insights
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-orange-400 transition">
                FAQs
              </Link>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-white font-semibold mb-3">Legal</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-orange-400 transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-and-conditions"
                className="hover:text-orange-400 transition"
              >
                Terms & Conditions
              </Link>
            </li>
          </ul>

          {/* Social Icons */}
          <div className="mt-5 flex gap-4">
            <Link
              href="#"
              className="hover:text-orange-400 transition"
              aria-label="Website"
            >
              <Globe size={18} />
            </Link>
            <Link
              href="#"
              className="hover:text-orange-400 transition"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </Link>
            <Link
              href="#"
              className="hover:text-orange-400 transition"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </Link>
            <Link
              href="#"
              className="hover:text-orange-400 transition"
              aria-label="Twitter"
            >
              <Twitter size={18} />
            </Link>
            <Link
              href="#"
              className="hover:text-orange-400 transition"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
        © 2025 <span className="text-orange-500 font-semibold">ERMS</span>. All
        Rights Reserved.
      </div>
    </footer>
  );
}
