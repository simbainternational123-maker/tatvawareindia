import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { FAQModel } from "@/models/FAQ";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const faq = await FAQModel.findByIdAndUpdate(id, { $set: body }, { new: true }).lean();
    if (!faq) return apiError("FAQ not found", 404);
    return apiSuccess(faq, "FAQ updated");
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
    const faq = await FAQModel.findByIdAndDelete(id);
    if (!faq) return apiError("FAQ not found", 404);
    return apiSuccess(null, "FAQ deleted");
  } catch {
    return apiError("Failed to delete FAQ", 500);
  }
}
