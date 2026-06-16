import { NextRequest } from "next/server";
import { apiSuccess, apiError } from "@/lib/utils";

interface QuoteItem {
  slug: string;
  name: string;
  category: string;
  quantity: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, company, notes, items } = body as {
      name?: string;
      email?: string;
      phone?: string;
      company?: string;
      notes?: string;
      items?: QuoteItem[];
    };

    if (!name || !email || !phone) {
      return apiError("Name, email, and phone are required", 400);
    }
    if (!Array.isArray(items) || items.length === 0) {
      return apiError("Quote list is empty", 400);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return apiError("Invalid email address", 400);
    }

    // In production: integrate with SendGrid / Nodemailer / Resend.
    // Mirroring /api/contact behaviour for now.
    console.log("Quote request submission:", {
      contact: { name, company, email, phone, notes },
      items,
      receivedAt: new Date().toISOString(),
    });

    return apiSuccess(
      null,
      "Quote request sent! Our team will get back to you within 2 business hours."
    );
  } catch {
    return apiError("Failed to submit quote request", 500);
  }
}
