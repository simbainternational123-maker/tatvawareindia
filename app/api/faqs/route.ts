import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { FAQModel } from "@/models/FAQ";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError, buildPaginationMeta, parsePaginationParams } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = parsePaginationParams(searchParams);
    const status = searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const [faqs, total] = await Promise.all([
      FAQModel.find(filter).sort({ order: 1 }).skip(skip).limit(limit).lean(),
      FAQModel.countDocuments(filter),
    ]);
    return apiSuccess(faqs, undefined, 200, buildPaginationMeta(total, page, limit));
  } catch {
    return apiError("Failed to fetch FAQs", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const body = await req.json();
    const faq = await FAQModel.create(body);
    return apiSuccess(faq, "FAQ created", 201);
  } catch (err: unknown) {
    return apiError(err instanceof Error ? err.message : "Failed to create FAQ", 500);
  }
}
