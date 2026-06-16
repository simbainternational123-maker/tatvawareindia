import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Calendar, User, ArrowLeft, Tag } from "lucide-react";
import { connectDB } from "@/lib/mongoose";
import { BlogPostModel } from "@/models/BlogPost";
import { formatDate } from "@/lib/utils";
import type { IBlogPost } from "@/types";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getPost(slug: string): Promise<IBlogPost | null> {
  try {
    await connectDB();
    const post = await BlogPostModel.findOne({ slug, status: "published" })
      .populate("author", "name avatar")
      .lean() as IBlogPost | null;
    if (post) {
      await BlogPostModel.updateOne({ slug }, { $inc: { views: 1 } });
    }
    return post;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [{ url: post.coverImage }] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const authorName =
    typeof post.author === "object" && "name" in post.author
      ? (post.author as { name: string }).name
      : "Tatvaware";

  return (
    <>
      <div className="bg-gray-900 pt-24 pb-16">
        <div className="container-custom max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={15} /> Back to Blog
          </Link>

          {post.category && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white mb-4">
              <Tag size={11} /> {post.category}
            </span>
          )}
          <h1 className="font-heading text-3xl font-bold text-white sm:text-4xl leading-tight">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-400">
            {post.publishedAt && (
              <span className="flex items-center gap-1.5">
                <Calendar size={14} /> {formatDate(post.publishedAt)}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <User size={14} /> {authorName}
            </span>
          </div>
        </div>
      </div>

      <section className="section-padding bg-gray-50">
        <div className="container-custom max-w-4xl">
          {post.coverImage && (
            <div className="relative mb-10 h-64 sm:h-96 overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 900px"
              />
            </div>
          )}
          <div
            className="prose prose-lg max-w-none prose-headings:font-heading prose-a:text-brand-600 prose-img:rounded-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-12 border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-500 text-sm mb-4">Share this article</p>
            <div className="flex justify-center gap-3">
              {[
                { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL}/blog/${post.slug}`)}` },
                { label: "Twitter", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`${process.env.NEXT_PUBLIC_SITE_URL}/blog/${post.slug}`)}` },
              ].map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
