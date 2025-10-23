"use client";
import { useState, useEffect } from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (term: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [mounted, setMounted] = useState(false);
  const [query, setQuery] = useState("");

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <div className="flex items-center gap-3 max-w-md mx-auto">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search reports..."
        className="flex-1 border border-slate-300 rounded-lg px-4 py-3 text-slate-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
      />
      <button
        onClick={() => onSearch(query)}
        className="bg-orange-600 text-white px-4 py-3 rounded-lg hover:bg-orange-700 flex items-center gap-2"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </div>
  );
}
