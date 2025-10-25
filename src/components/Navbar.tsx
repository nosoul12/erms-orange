"use client";

import React, { useState, useRef, useLayoutEffect } from "react";
// Removed Next.js imports
import { Search, Menu, X, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// --- Data Arrays ---
const reportCategories = [
  "Aerospace & Defense",
  "Agriculture",
  "Animal Nutrition & Wellness",
  "Automotive",
  "Chemicals & Materials",
  "Consumer Goods and Services",
  "Energy & Power",
  "Financial Services and Investment Intelligence",
  "Food & Beverage",
  "Healthcare",
  "Home and Property Improvement",
  "Hospitality and Tourism",
  "Logistics",
  "Manufacturing Products and Services",
  "Packaging Market Research",
  "Professional and Commercial Services",
  "Real Estate and Construction",
  "Retail",
  "Technology, Media and Telecom",
];

const aboutMenu = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/clients", label: "Our Clients" },
  { href: "/partners", label: "Partners" },
  { href: "/careers", label: "Careers" },
  { href: "/awards", label: "Awards & Recognition" },
];

const insightsMenu = [
  { href: "/insights", label: "Insights" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/media", label: "Media" },
  { href: "/social-responsibility", label: "Social Responsibility" },
];

// --- Dropdown Content Components ---
const ReportsDropdown = () => (
  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
    {reportCategories.map((cat) => (
      <a
        key={cat}
        href={`/industries/${cat.toLowerCase().replace(/ /g, "-")}`}
        className="text-sm text-gray-700 hover:text-orange-600 block"
      >
        {cat}
      </a>
    ))}
  </div>
);

const CustomResearchDropdown = () => (
  <div className="w-full">
    <a
      href="/custom-research"
      className="block text-sm py-2 text-gray-700 hover:text-orange-600"
    >
      Tailored Research
    </a>
    <a
      href="/consulting"
      className="block text-sm py-2 text-gray-700 hover:text-orange-600"
    >
      Consulting
    </a>
    <a
      href="/data-insights"
      className="block text-sm py-2 text-gray-700 hover:text-orange-600"
    >
      Data & Insights
    </a>
  </div>
);

const AboutDropdown = () => (
  <div className="w-full">
    {aboutMenu.map((item) => (
      <a
        key={item.href}
        href={item.href}
        className="block text-sm py-2 text-gray-700 hover:text-orange-600"
      >
        {item.label}
      </a>
    ))}
  </div>
);

const ResourcesDropdown = () => (
  <div className="w-full">
    {insightsMenu.map((item) => (
      <a
        key={item.href}
        href={item.href}
        className="block text-sm py-2 text-gray-700 hover:text-orange-600"
      >
        {item.label}
      </a>
    ))}
  </div>
);

const SearchDropdown = ({
  query,
  setQuery,
  handleSearch,
}: {
  query: string;
  setQuery: (q: string) => void;
  handleSearch: () => void;
}) => (
  <div className="flex items-center gap-3">
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      placeholder="Search reports..."
      className="flex-1 bg-white border border-gray-300 text-gray-900 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
      autoFocus
    />
    <button
      onClick={handleSearch}
      className="bg-orange-500 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600"
    >
      Search
    </button>
  </div>
);

// --- Main Navbar Component ---
// CHANGED: Removed 'export default' to fix multiple export error
function Navbar() {
  // Removed Next.js hooks
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rectStyle, setRectStyle] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);

  // --- Scroll State ---
  const [isVisible, setIsVisible] = useState(true);
  // MODIFIED: Removed lastScrollY ref as it's no longer needed

  // --- Kinsta-style Layout Logic ---
  const calculate = () => {
    const container = containerRef.current;
    if (!container) return;
    const c = container.getBoundingClientRect();

    const top = c.bottom;
    const left = c.left;
    const width = c.width;

    setRectStyle((prev) => {
      if (
        !prev ||
        prev.top !== top ||
        prev.left !== left ||
        prev.width !== width
      )
        return { top, left, width };
      return prev;
    });
  };

  useLayoutEffect(() => {
    calculate();
    const ro = new ResizeObserver(() => calculate());
    if (containerRef.current) ro.observe(containerRef.current);
    const onResize = () => calculate();
    window.addEventListener("resize", onResize);
    window.addEventListener("orientationchange", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onResize);
    };
  }, []);

  useLayoutEffect(() => {
    // Recalculate on any menu opening
    if (activeMenu || menuOpen) {
      requestAnimationFrame(() => calculate());
    }
  }, [activeMenu, menuOpen]);

  // --- Scroll Hide/Show Logic ---
  useLayoutEffect(() => {
    // MODIFIED: Simplified scroll logic
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Hide if scrolled past 100px, show only when near the top
      if (currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []); // Empty dependency array, runs once on mount

  // Changed to use window.location.href
  const handleSearch = () => {
    if (!query.trim()) return;
    window.location.href = `/reports?search=${encodeURIComponent(query)}`;
    setActiveMenu(null);
    setQuery("");
  };

  // --- Menu Content Map ---
  const menuContent: { [key: string]: React.ReactNode } = {
    reports: <ReportsDropdown />,
    custom: <CustomResearchDropdown />,
    about: <AboutDropdown />,
    insights: <ResourcesDropdown />,
    search: (
      <SearchDropdown
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
      />
    ),
  };

  return (
    // MODIFIED: Changed to motion.div and added animate prop for visibility
    <motion.div
      className="fixed top-0 left-0 w-full z-50 bg-transparent font-sans"
      animate={{ y: isVisible ? 0 : "-100%" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      {/* --- Main Desktop Navbar Container --- */}
      <div
        ref={containerRef}
        className={`relative max-w-7xl mx-auto px-8 py-4 my-6 flex items-center justify-between bg-white text-gray-900 shadow-lg ${
          activeMenu || menuOpen ? "rounded-t-lg" : "rounded-lg"
        } transition-all duration-200`}
      >
        {/* LOGO */}
        <div className="flex-shrink-0" onMouseEnter={() => setActiveMenu(null)}>
          <a href="/" className="text-gray-900 font-bold text-2xl select-none">
            ER<span className="text-orange-500">MS</span>
          </a>
        </div>

        {/* --- Center Nav --- */}
        <nav className="hidden md:flex items-center gap-6">
          <NavItem
            label="Reports"
            menuKey="reports"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
          <NavItem
            label="Custom Research"
            menuKey="custom"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
          <NavItem
            label="About"
            menuKey="about"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />
          <NavItem
            label="Resources"
            menuKey="insights"
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
          />

          <div className="relative" onMouseEnter={() => setActiveMenu(null)}>
            <a
              href="/subscription"
              className="px-2 py-1 rounded-md transition text-sm font-medium text-gray-700 hover:text-orange-600"
            >
              Subscription
            </a>
          </div>
          <div className="relative" onMouseEnter={() => setActiveMenu(null)}>
            <a
              href="/contact"
              className="px-2 py-1 rounded-md transition text-sm font-medium text-gray-700 hover:text-orange-600"
            >
              Contact
            </a>
          </div>
        </nav>

        {/* --- Right Side Actions --- */}
        <div className="hidden md:flex items-center gap-5">
          <div className="relative" onMouseEnter={() => setActiveMenu(null)}>
            <a
              href="tel:+16177652493"
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-black"
            >
              <Phone className="w-4 h-4" /> +1 617-765-2493
            </a>
          </div>

          {/* Search trigger */}
          <div
            className="relative"
            onMouseEnter={() => setActiveMenu("search")}
            onMouseLeave={() => setActiveMenu(null)}
          >
            <button
              className={`p-2 rounded-md transition text-gray-600 ${
                activeMenu === "search"
                  ? "text-orange-600 bg-orange-500/10"
                  : "hover:text-black"
              }`}
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          <div className="relative" onMouseEnter={() => setActiveMenu(null)}>
            <a
              href="/cart"
              className="bg-orange-500 text-white text-sm px-4 py-2 rounded-md font-semibold hover:bg-orange-600"
            >
              Buy Reports
            </a>
          </div>
        </div>

        {/* --- Mobile Menu Button --- */}
        <button
          className="md:hidden text-gray-900"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* --- Kinsta-style Seamless Dropdown Renderer --- */}
        <AnimatePresence>
          {activeMenu && rectStyle && menuContent[activeMenu] && (
            <motion.div
              className="fixed z-50 bg-white rounded-b-lg shadow-xl"
              style={{
                top: rectStyle.top + "px",
                left: rectStyle.left + "px",
                width: rectStyle.width + "px",
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onMouseEnter={() => setActiveMenu(activeMenu)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <div className="py-8 px-10">{menuContent[activeMenu]}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* --- Mobile Menu Dropdown --- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="md:hidden bg-white rounded-b-lg shadow-xl max-w-7xl mx-auto"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="flex flex-col px-6 py-3 space-y-2 text-gray-900 text-sm">
              <a
                href="/reports"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Reports
              </a>
              <a
                href="/custom-research"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Custom Research
              </a>
              <a
                href="/about"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
              <a
                href="/insights"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Resources
              </a>
              <a
                href="/subscription"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Subscription
              </a>
              <a
                href="/contact"
                className="py-2 border-b border-gray-200 hover:text-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
              <a
                href="/cart"
                className="mt-3 text-center px-4 py-2 bg-orange-500 text-white rounded-full text-sm font-semibold hover:bg-orange-600"
                onClick={() => setMenuOpen(false)}
              >
                Buy Reports
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// --- Reusable Nav Item Component ---
const NavItem = ({
  label,
  menuKey,
  activeMenu,
  setActiveMenu,
}: {
  label: string;
  menuKey: string;
  activeMenu: string | null;
  setActiveMenu: (key: string | null) => void;
}) => (
  <div
    className="relative"
    onMouseEnter={() => setActiveMenu(menuKey)}
    onMouseLeave={() => setActiveMenu(null)}
  >
    <button
      className={`flex items-center gap-1 px-2 py-1 rounded-md transition text-sm font-medium ${
        activeMenu === menuKey
          ? "text-orange-600 bg-orange-500/10"
          : "text-gray-700 hover:text-orange-600"
      }`}
    >
      {label}
      <ChevronDown className="w-4 h-4" />
    </button>
  </div>
);

// --- Main App Component to Render Navbar ---
// This is needed to make the JSX file runnable
export default function App() {
  return (
    <div>
      <Navbar />
      </div>
  );
}