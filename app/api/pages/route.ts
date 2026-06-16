import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { PageModel } from "@/models/Page";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError, createSlug } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;

    const pages = await PageModel.find(filter)
      .select("-sections")
      .sort({ updatedAt: -1 })
      .lean();
    return apiSuccess(pages);
  } catch {
    return apiError("Failed to fetch pages", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const body = await req.json();
    const slug = body.slug || createSlug(body.title);
    const existing = await PageModel.findOne({ slug });
    if (existing) return apiError("Page with this slug already exists", 409);
    const page = await PageModel.create({ ...body, slug });
    return apiSuccess(page, "Page created", 201);
  } catch (err: unknown) {
    return apiError(err instanceof Error ? err.message : "Failed to create page", 500);
  }
}
