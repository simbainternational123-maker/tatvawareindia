import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/lib/utils";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return apiError("Name, email, and message are required", 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return apiError("Invalid email address", 400);
    }

    // In production: integrate with SendGrid / Nodemailer / Resend
    console.log("Contact form submission:", { name, email, phone, subject, message });

    return apiSuccess(null, "Message sent successfully. We will get back to you shortly.");
  } catch {
    return apiError("Failed to send message", 500);
  }
}
