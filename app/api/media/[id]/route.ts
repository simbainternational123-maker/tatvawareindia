import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { MediaModel } from "@/models/Media";
import { requireAdmin } from "@/lib/api-helpers";
import { deleteFromCloudinary } from "@/lib/cloudinary";
import { apiSuccess, apiError } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const { alt } = await req.json();
    const media = await MediaModel.findByIdAndUpdate(id, { $set: { alt } }, { new: true }).lean();
    if (!media) return apiError("Media not found", 404);
    return apiSuccess(media, "Updated");
  } catch {
    return apiError("Update failed", 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;
  try {
    await connectDB();
    const { id } = await params;
    const media = await MediaModel.findById(id);
    if (!media) return apiError("Media not found", 404);

    await deleteFromCloudinary(media.publicId);
    await MediaModel.findByIdAndDelete(id);
    return apiSuccess(null, "Media deleted");
  } catch {
    return apiError("Failed to delete media", 500);
  }
}
