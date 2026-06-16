import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { SiteSettingModel } from "@/models/SiteSetting";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError } from "@/lib/utils";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const group = searchParams.get("group");
    const filter: Record<string, unknown> = {};
    if (group) filter.group = group;
    const settings = await SiteSettingModel.find(filter).sort({ group: 1 }).lean();
    return apiSuccess(settings);
  } catch {
    return apiError("Failed to fetch settings", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const body = await req.json();
    const setting = await SiteSettingModel.findOneAndUpdate(
      { key: body.key },
      { $set: body },
      { upsert: true, new: true }
    ).lean();
    return apiSuccess(setting, "Setting saved");
  } catch (err: unknown) {
    return apiError(err instanceof Error ? err.message : "Save failed", 500);
  }
}

export async function PATCH(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const updates: Array<{ key: string; value: unknown }> = await req.json();
    const ops = updates.map(({ key, value }) =>
      SiteSettingModel.updateOne({ key }, { $set: { value } })
    );
    await Promise.all(ops);
    return apiSuccess(null, "Settings updated");
  } catch (err: unknown) {
    return apiError(err instanceof Error ? err.message : "Bulk update failed", 500);
  }
}
