import { connectDB } from "@/lib/mongoose";
import { ProductModel } from "@/models/Product";
import { BlogPostModel } from "@/models/BlogPost";
import { TestimonialModel } from "@/models/Testimonial";
import { MediaModel } from "@/models/Media";
import { requireAdmin } from "@/lib/api-helpers";
import { apiSuccess, apiError } from "@/lib/utils";

export async function GET() {
  const authResult = await requireAdmin();
  if ("error" in authResult) return authResult.error;

  try {
    await connectDB();
    const [products, publishedProducts, blogPosts, publishedPosts, testimonials, media] =
      await Promise.all([
        ProductModel.countDocuments(),
        ProductModel.countDocuments({ status: "published" }),
        BlogPostModel.countDocuments(),
        BlogPostModel.countDocuments({ status: "published" }),
        TestimonialModel.countDocuments(),
        MediaModel.countDocuments(),
      ]);

    const recentProducts = await ProductModel.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name status createdAt")
      .lean();

    const recentPosts = await BlogPostModel.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("title status createdAt")
      .lean();

    return apiSuccess({
      stats: { products, publishedProducts, blogPosts, publishedPosts, testimonials, media },
      recentProducts,
      recentPosts,
    });
  } catch {
    return apiError("Failed to load dashboard", 500);
  }
}
