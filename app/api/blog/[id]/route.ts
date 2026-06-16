import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { BlogPostModel } from "@/models/BlogPost";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError, createSlug } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, { params }: Params) {
  try {
    await connectDB();
    const { id } = await params;
    const isObjectId = /^[0-9a-f]{24}$/.test(id);
    const post = await BlogPostModel.findOne(
      isObjectId ? { _id: id } : { slug: id }
    )
      .populate("author", "name avatar")
      .lean();

    if (!post) return apiError("Blog post not found", 404);

    // Increment view count on slug-based (public) access
    if (!isObjectId) {
      await BlogPostModel.updateOne({ _id: post._id }, { $inc: { views: 1 } });
    }

    return apiSuccess(post);
  } catch {
    return apiError("Failed to fetch blog post", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    if (body.title && !body.slug) body.slug = createSlug(body.title);
    if (body.status === "published" && !body.publishedAt) {
      body.publishedAt = new Date();
    }

    const post = await BlogPostModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    ).lean();
    if (!post) return apiError("Blog post not found", 404);
    return apiSuccess(post, "Blog post updated");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update blog post";
    return apiError(msg, 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const { id } = await params;
    const post = await BlogPostModel.findByIdAndDelete(id);
    if (!post) return apiError("Blog post not found", 404);
    return apiSuccess(null, "Blog post deleted");
  } catch {
    return apiError("Failed to delete blog post", 500);
  }
}
