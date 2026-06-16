import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { BlogPostModel } from "@/models/BlogPost";
import { requireAdmin } from "@/lib/api-helpers";
import {
  apiSuccess,
  apiError,
  createSlug,
  buildPaginationMeta,
  parsePaginationParams,
} from "@/lib/utils";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const { page, limit, skip } = parsePaginationParams(searchParams);

    const filter: Record<string, unknown> = {};
    const status = searchParams.get("status");
    if (status) filter.status = status;
    const category = searchParams.get("category");
    if (category) filter.category = category;
    const tag = searchParams.get("tag");
    if (tag) filter.tags = tag;

    const [posts, total] = await Promise.all([
      BlogPostModel.find(filter)
        .populate("author", "name avatar")
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      BlogPostModel.countDocuments(filter),
    ]);

    return apiSuccess(posts, undefined, 200, buildPaginationMeta(total, page, limit));
  } catch {
    return apiError("Failed to fetch blog posts", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  const session = await auth();
  try {
    await connectDB();
    const body = await req.json();
    const slug = body.slug || createSlug(body.title);

    const existing = await BlogPostModel.findOne({ slug });
    if (existing) return apiError("A post with this slug already exists", 409);

    if (body.status === "published" && !body.publishedAt) {
      body.publishedAt = new Date();
    }

    const post = await BlogPostModel.create({
      ...body,
      slug,
      author: session?.user?.id,
    });
    return apiSuccess(post, "Blog post created", 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create blog post";
    return apiError(msg, 500);
  }
}
