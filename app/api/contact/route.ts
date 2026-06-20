import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail, isEmailConfigured } from "@/lib/email";
import { connectDB, isMongoConfigured } from "@/lib/mongodb";
import { ContactMessageModel } from "@/models/ContactMessage";

export const maxDuration = 30;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MIN_SUBMIT_MS = 2000;

export async function POST(request: NextRequest) {
  try {
    if (!isEmailConfigured()) {
      return NextResponse.json(
        {
          error:
            "Contact form is not configured yet. Please set SMTP environment variables.",
        },
        { status: 503 }
      );
    }

    const body = await request.json();
    const { name, email, message, _elapsed } = body;

    // Reject instant bot submissions (no hidden field — avoids browser autofill)
    if (typeof _elapsed !== "number" || _elapsed < MIN_SUBMIT_MS) {
      console.info(
        `[contact] Rejected fast submit (${_elapsed ?? "missing"}ms)`
      );
      return NextResponse.json({ success: true });
    }

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters." },
        { status: 400 }
      );
    }

    const payload = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    };

    if (isMongoConfigured()) {
      try {
        await connectDB();
        await ContactMessageModel.create({
          ...payload,
          read: false,
        });
      } catch (dbError) {
        console.error("Failed to save contact message:", dbError);
      }
    }

    await sendContactEmail(payload);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to send message. Please try again later.",
      },
      { status: 500 }
    );
  }
}
