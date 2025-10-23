"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HubsPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to Industries page (deprecated route)
    const timer = setTimeout(() => {
      router.push("/industries");
    }, 1200); // short delay for smooth UX
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-orange-100 via-white to-white text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
        Redirecting to <span className="text-orange-600">Industries</span>...
      </h1>
      <p className="text-gray-600 mb-8">
        The Hubs section has been deprecated. You’ll be redirected shortly.
      </p>
      <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin" />
    </main>
  );
}
