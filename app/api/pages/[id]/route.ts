import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { PageModel } from "@/models/Page";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    await connectDB();
    const { id } = await params;
    const isObjectId = /^[0-9a-f]{24}$/.test(id);
    const page = await PageModel.findOne(isObjectId ? { _id: id } : { slug: id }).lean();
    if (!page) return apiError("Page not found", 404);
    return apiSuccess(page);
  } catch {
    return apiError("Failed to fetch page", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    const page = await PageModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    ).lean();
    if (!page) return apiError("Page not found", 404);
    return apiSuccess(page, "Page updated");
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
    const page = await PageModel.findByIdAndDelete(id);
    if (!page) return apiError("Page not found", 404);
    return apiSuccess(null, "Page deleted");
  } catch {
    return apiError("Failed to delete page", 500);
  }
}
