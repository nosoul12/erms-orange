import "../app/globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Market Analytics Hub",
  description: "Discover market insights and industry reports",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="relative bg-gradient-to-b from-orange-50 to-white text-gray-900 min-h-screen">
        {/* Fixed navbar that sits on top of the background */}
        <Navbar />

        {/* Page content starts behind navbar, then scrolls normally */}
        <main className="relative z-0 -mt-[80px] pt-[80px] flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
