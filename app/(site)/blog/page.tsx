import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Calendar, User, ArrowRight, Tag } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { connectDB } from "@/lib/mongoose";
import { BlogPostModel } from "@/models/BlogPost";
import { formatDate } from "@/lib/utils";
import type { IBlogPost } from "@/types";

export const metadata: Metadata = {
  title: "Blog | Eco-Friendly Packaging Tips & Industry News",
  description:
    "Read the latest articles on eco-friendly packaging, paper cup trends, sustainable food service, and industry news from Tatvaware.",
};

const staticPosts = [
  { slug: "best-paper-cups-manufacturer-delhi", title: "Best Paper Cups Manufacturer in Delhi", excerpt: "Explore what makes a top-tier paper cups manufacturer and why Tatvaware leads the industry in Delhi NCR.", category: "Paper Cup", publishedAt: new Date("2024-01-15") },
  { slug: "eco-friendly-paper-cups", title: "Best Eco-Friendly Paper Cups", excerpt: "A complete guide to choosing the most sustainable, food-safe paper cups for your cafe, restaurant, or event.", category: "Eco-Friendly", publishedAt: new Date("2024-02-01") },
  { slug: "recyclable-paper-cups", title: "Why Recyclable Paper Cups Are the Future", excerpt: "Understand the environmental impact of your packaging choices and why switching to recyclable cups matters.", category: "Eco-Friendly", publishedAt: new Date("2024-02-20") },
  { slug: "take-out-food-boxes", title: "Choosing the Right Take-Out Food Boxes", excerpt: "From kraft paper to PE-coated boards — a comprehensive guide to selecting food boxes for your delivery business.", category: "Packaging", publishedAt: new Date("2024-03-05") },
  { slug: "kraft-paper-lunch-box", title: "Kraft Paper Lunch Box: The Smart Choice", excerpt: "Why kraft paper lunch boxes are winning over restaurants and meal prep services across India.", category: "Packaging", publishedAt: new Date("2024-03-20") },
  { slug: "custom-printed-food-boxes", title: "Custom Printed Food Boxes for Your Brand", excerpt: "How custom packaging creates brand recognition, improves customer experience, and drives repeat business.", category: "Branding", publishedAt: new Date("2024-04-01") },
];

async function getPosts(): Promise<IBlogPost[]> {
  try {
    await connectDB();
    return await BlogPostModel.find({ status: "published" })
      .populate("author", "name")
      .sort({ publishedAt: -1 })
      .limit(20)
      .lean() as IBlogPost[];
  } catch {
    return [];
  }
}

export default async function BlogPage() {
  const dbPosts = await getPosts();
  const posts = dbPosts.length > 0 ? dbPosts : staticPosts;

  return (
    <>
      {/* Header */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-300">
            Our Blog
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Packaging Insights & Industry News
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            Tips, trends, and insights on eco-friendly packaging, sustainable food service, and
            growing your business with better packaging.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const p = post as IBlogPost & { title?: string; slug?: string; excerpt?: string; publishedAt?: Date; category?: string };
                return (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 hover:shadow-xl hover:ring-brand-200 transition-all duration-300"
                  >
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-brand-50 to-brand-100">
                      {(p as IBlogPost).coverImage ? (
                        <Image
                          src={(p as IBlogPost).coverImage}
                          alt={p.title ?? ""}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-6xl">📰</div>
                      )}
                      {p.category && (
                        <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white">
                          <Tag size={10} />
                          {p.category}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
                        {p.publishedAt && (
                          <span className="flex items-center gap-1">
                            <Calendar size={12} />
                            {formatDate(p.publishedAt)}
                          </span>
                        )}
                        {(p as IBlogPost).author && (
                          <span className="flex items-center gap-1">
                            <User size={12} />
                            {typeof (p as IBlogPost).author === "object"
                              ? ((p as IBlogPost).author as { name: string }).name
                              : "Tatvaware"}
                          </span>
                        )}
                      </div>
                      <h2 className="font-heading text-base font-semibold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
                        {p.title}
                      </h2>
                      <p className="mt-2 flex-1 text-sm text-gray-500 leading-relaxed line-clamp-3">
                        {p.excerpt}
                      </p>
                      <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-600">
                        Read More
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              <p className="text-5xl mb-4">📝</p>
              <p className="text-lg font-medium">No posts published yet</p>
              <p className="text-sm mt-2">Check back soon for packaging tips and industry news.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
