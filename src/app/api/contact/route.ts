import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Example: handle form data
    console.log("Contact form submitted:", data);

    // You can integrate MongoDB, SendGrid, or Nodemailer here
    return NextResponse.json({ success: true, message: "Message received!" });
  } catch (error) {
    console.error("Error handling contact request:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
