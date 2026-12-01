import { NextResponse } from "next/server";
import { sendBookingEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const tripType = String(body.tripType || "Custom Trip").trim();
    const destination = String(body.destination || "").trim();
    const groupSize = String(body.groupSize || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone number are required." },
        { status: 400 }
      );
    }

    const res = await sendBookingEmail({
      name,
      email,
      phone,
      tripType,
      destination,
      groupSize,
      message,
    });

    return NextResponse.json({ success: true, mode: res.mode });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Failed to submit your booking inquiry." },
      { status: 500 }
    );
  }
}
