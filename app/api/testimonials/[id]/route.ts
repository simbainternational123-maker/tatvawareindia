import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { TestimonialModel } from "@/models/Testimonial";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    await connectDB();
    const { id } = await params;
    const t = await TestimonialModel.findById(id).lean();
    if (!t) return apiError("Testimonial not found", 404);
    return apiSuccess(t);
  } catch {
    return apiError("Failed to fetch testimonial", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const t = await TestimonialModel.findByIdAndUpdate(id, { $set: body }, { new: true }).lean();
    if (!t) return apiError("Testimonial not found", 404);
    return apiSuccess(t, "Testimonial updated");
  } catch (err: unknown) {
    return apiError(err instanceof Error ? err.message : "Update failed", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const t = await TestimonialModel.findByIdAndDelete(id);
    if (!t) return apiError("Testimonial not found", 404);
    return apiSuccess(null, "Testimonial deleted");
  } catch {
    return apiError("Failed to delete testimonial", 500);
  }
}
