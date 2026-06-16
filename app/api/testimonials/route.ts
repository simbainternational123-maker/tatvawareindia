import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { TestimonialModel } from "@/models/Testimonial";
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

    const [testimonials, total] = await Promise.all([
      TestimonialModel.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
      TestimonialModel.countDocuments(filter),
    ]);
    return apiSuccess(testimonials, undefined, 200, buildPaginationMeta(total, page, limit));
  } catch {
    return apiError("Failed to fetch testimonials", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const body = await req.json();
    const testimonial = await TestimonialModel.create(body);
    return apiSuccess(testimonial, "Testimonial created", 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create testimonial";
    return apiError(msg, 500);
  }
}
