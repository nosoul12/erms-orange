// src/app/api/reports/[slug]/route.ts
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const backendUrl = `${process.env.BACKEND_API_URL}/reports/${slug}`;

    const res = await fetch(backendUrl, {
      next: { revalidate: 600 }, // Revalidate cache every 10 minutes
    });

    if (!res.ok) {
      if (res.status === 404) {
        return NextResponse.json(
          { success: false, message: "Report not found" },
          { status: 404 }
        );
      }
      throw new Error("Failed to fetch report from backend");
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
