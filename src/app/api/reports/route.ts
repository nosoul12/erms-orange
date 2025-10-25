export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const backend = process.env.BACKEND_API_URL || "http://localhost:5000/api"; // 👈 fallback
    const backendUrl = `${backend}/reports?${searchParams.toString()}`;

    const res = await fetch(backendUrl, {
      next: { revalidate: 60 },
    });

    const data = await res.json();
    return Response.json(data);
  } catch (error: any) {
    console.error("❌ Error in /api/reports route:", error);
    return Response.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
