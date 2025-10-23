import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  const report = {
    slug,
    title: `Market Research Report: ${slug.replace(/-/g, " ")}`,
    description: `Detailed insights and forecast for ${slug.replace(
      /-/g,
      " "
    )} industry.`,
    price: 2499,
  };

  return NextResponse.json(report);
}
