import { NextRequest } from "next/server";
import { connectDB } from "@/lib/mongoose";
import { ProductModel } from "@/models/Product";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError, createSlug } from "@/lib/utils";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, { params }: Params) {
  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findOne({
      $or: [{ _id: id.match(/^[0-9a-f]{24}$/) ? id : null }, { slug: id }],
    }).lean();
    if (!product) return apiError("Product not found", 404);
    return apiSuccess(product);
  } catch {
    return apiError("Failed to fetch product", 500);
  }
}

export async function PATCH(req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const { id } = await params;
    const body = await req.json();
    if (body.name && !body.slug) body.slug = createSlug(body.name);

    const product = await ProductModel.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: true }
    ).lean();
    if (!product) return apiError("Product not found", 404);
    return apiSuccess(product, "Product updated");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update product";
    return apiError(msg, 500);
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const { id } = await params;
    const product = await ProductModel.findByIdAndDelete(id);
    if (!product) return apiError("Product not found", 404);
    return apiSuccess(null, "Product deleted");
  } catch {
    return apiError("Failed to delete product", 500);
  }
}
