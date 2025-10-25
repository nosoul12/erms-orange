// src/app/api/categories/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const backendUrl = `${process.env.BACKEND_API_URL}/categories`;
    const res = await fetch(backendUrl, {
      next: { revalidate: 3600 }, // Revalidate cache every hour
    });

    if (!res.ok) {
      throw new Error("Failed to fetch categories from backend");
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
