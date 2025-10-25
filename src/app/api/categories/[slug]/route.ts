// src/app/api/categories/[slug]/route.ts
import { NextRequest, NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const backendUrl = `${process.env.BACKEND_API_URL}/categories/${slug}`;

    const res = await fetch(backendUrl, {
      next: { revalidate: 600 },
    });

    if (!res.ok) {
      if (res.status === 404) {
        return NextResponse.json(
          { success: false, message: "Category not found" },
          { status: 404 }
        );
      }
      throw new Error("Failed to fetch category from backend");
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
