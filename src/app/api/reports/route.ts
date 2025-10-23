import { NextResponse } from "next/server";

// ✅ Dynamic API route for fetching a report by slug
export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;

    // Temporary dummy data
    const report = {
      slug,
      title: `Market Research Report: ${slug.replace(/-/g, " ")}`,
      description: `Detailed insights and trends for ${slug.replace(
        /-/g,
        " "
      )} market.`,
      price: 2499,
      published: "2025-10-20",
    };

    return NextResponse.json(report);
  } catch (error) {
    console.error("Error in report API:", error);
    return NextResponse.json(
      { error: "Failed to fetch report" },
      { status: 500 }
    );
  }
}
