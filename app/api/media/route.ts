import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { MediaModel } from "@/models/Media";
import { requireAdmin } from "@/lib/api-helpers";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { apiSuccess, apiError, buildPaginationMeta, parsePaginationParams } from "@/lib/utils";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = parsePaginationParams(searchParams);
    const type = searchParams.get("type");
    const filter: Record<string, unknown> = {};
    if (type) filter.type = type;

    const [media, total] = await Promise.all([
      MediaModel.find(filter)
        .populate("uploadedBy", "name")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      MediaModel.countDocuments(filter),
    ]);
    return apiSuccess(media, undefined, 200, buildPaginationMeta(total, page, limit));
  } catch {
    return apiError("Failed to fetch media", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  const session = await auth();
  try {
    await connectDB();
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) return apiError("No file provided", 400);

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) return apiError("File size exceeds 10MB limit", 400);

    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4"];
    if (!allowedTypes.includes(file.type)) {
      return apiError("File type not supported", 400);
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const resourceType = file.type.startsWith("video") ? "video" : "image";

    const uploaded = await uploadToCloudinary(buffer, {
      folder: "nascentkraft/media",
      resourceType,
    });

    const mediaType = file.type.startsWith("video") ? "video" : "image";
    const media = await MediaModel.create({
      filename: uploaded.publicId.split("/").pop(),
      originalName: file.name,
      url: uploaded.url,
      publicId: uploaded.publicId,
      type: mediaType,
      size: file.size,
      width: uploaded.width,
      height: uploaded.height,
      alt: formData.get("alt") || file.name,
      uploadedBy: session?.user?.id,
    });

    return apiSuccess(media, "File uploaded", 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Upload failed";
    return apiError(msg, 500);
  }
}
