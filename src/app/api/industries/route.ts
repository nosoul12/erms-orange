import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Example: placeholder API response
    const industries = [
      { id: 1, name: "Aerospace & Defense" },
      { id: 2, name: "Healthcare" },
      { id: 3, name: "Energy & Power" },
    ];

    return NextResponse.json(industries);
  } catch (error) {
    console.error("Error in industries API:", error);
    return NextResponse.json(
      { error: "Failed to fetch industries" },
      { status: 500 }
    );
  }
}
