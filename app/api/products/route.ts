import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { ProductModel } from "@/models/Product";
import { requireAdmin } from "@/lib/api-helpers";
import {
  apiSuccess,
  apiError,
  createSlug,
  buildPaginationMeta,
  parsePaginationParams,
} from "@/lib/utils";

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

    const [products, total] = await Promise.all([
      ProductModel.find(filter)
        .sort({ order: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      ProductModel.countDocuments(filter),
    ]);

    return apiSuccess(products, undefined, 200, buildPaginationMeta(total, page, limit));
  } catch {
    return apiError("Failed to fetch products", 500);
  }
}

export async function POST(req: NextRequest) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const body = await req.json();
    const slug = body.slug || createSlug(body.name);

    const existing = await ProductModel.findOne({ slug });
    if (existing) return apiError("A product with this slug already exists", 409);

    const product = await ProductModel.create({ ...body, slug });
    return apiSuccess(product, "Product created", 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to create product";
    return apiError(msg, 500);
  }
}
