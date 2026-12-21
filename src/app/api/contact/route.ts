import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import { ContactInquiry } from "@/models/ContactInquiry";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const projectType = String(body?.projectType ?? "SaaS MVP").trim();
    const budget = String(body?.budget ?? "Flexible").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and project details are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isMongoConfigured()) {
      return NextResponse.json({
        ok: true,
        persisted: false,
        message:
          "Inquiry received in demo mode. Configure MONGODB_URI in .env.local to persist submissions to MongoDB.",
      });
    }

    await connectToDatabase();
    const created = await ContactInquiry.create({
      name,
      email,
      projectType,
      budget,
      message,
    });

    return NextResponse.json(
      {
        ok: true,
        persisted: true,
        id: String(created._id),
        message:
          "Thank you! Your inquiry has been saved. I will respond within 24 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to submit your inquiry right now." },
      { status: 500 }
    );
  }
}
