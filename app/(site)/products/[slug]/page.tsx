import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { PageBanner } from "@/components/site/PageBanner";
import { AddToQuoteButton } from "@/components/site/AddToQuoteButton";
import { catalog, getProductBySlug } from "@/lib/catalog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return catalog.flatMap((c) =>
    c.products.map((p) => ({ slug: p.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const found = getProductBySlug(slug);
  if (!found) return { title: "Product Not Found" };

  return {
    title: `${found.product.name} | Tatvaware`,
    description: found.product.shortDescription,
    openGraph: {
      title: `${found.product.name} | Eco-Friendly Packaging`,
      description: found.product.shortDescription,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const found = getProductBySlug(slug);
  if (!found) notFound();

  const { product, category } = found;
  const relatedProducts = category.products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageBanner
        eyebrow="Product"
        title={product.name}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: category.name, href: `/products/category/${category.slug}` },
          { label: product.name },
        ]}
      />

      {/* Product detail */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Visual */}
            <div>
              <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-9xl">
                    {product.emoji ?? "📦"}
                  </div>
                )}
              </div>
            </div>

            {/* Info */}
            <div>
              <Link
                href={`/products/category/${category.slug}`}
                className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700 hover:bg-brand-200 transition-colors"
              >
                {category.name}
              </Link>
              <h1 className="mt-3 font-heading text-3xl font-bold text-gray-900 sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-4 text-gray-600 leading-relaxed">{product.description}</p>

              {/* Sizes */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mt-6">
                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    Available Sizes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              {product.features && product.features.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                    Product Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.features.map((f) => (
                      <div
                        key={f}
                        className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-all hover:border-brand-200 hover:shadow-md"
                      >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                          <CheckCircle2 size={18} strokeWidth={2.5} />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Specs */}
              {product.specifications && product.specifications.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                    Technical Specifications
                  </h3>
                  <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="grid grid-cols-1 divide-y divide-gray-100">
                      {product.specifications.map((spec) => (
                        <div
                          key={spec.label}
                          className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 transition-colors hover:bg-gray-50"
                        >
                          <span className="text-xs font-bold uppercase text-gray-400 sm:text-sm">
                            {spec.label}
                          </span>
                          <span className="mt-1 text-sm font-semibold text-gray-900 sm:mt-0">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Add to Quote */}
              <div className="mt-8">
                <AddToQuoteButton
                  slug={product.slug}
                  name={product.name}
                  category={category.name}
                  emoji={product.emoji}
                  sizes={product.sizes}
                />
              </div>

              {/* CTAs */}
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi! I'm interested in ${product.name}. Please share pricing and MOQ details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
                <a
                  href="tel:+919267984500"
                  className="flex items-center gap-2 rounded-xl border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
                >
                  <Phone size={18} />
                  Call Now
                </a>
              </div>

              {/* Trust note */}
              <div className="mt-6 flex items-center gap-2 rounded-xl bg-green-50 p-4">
                <span className="text-green-600">✓</span>
                <p className="text-sm text-green-700">
                  {product.customizable
                    ? "Custom printing available — free design for simple logos. MOQ varies by product."
                    : "In-stock, standard sizes ready to dispatch within 7 working days."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
                  More from this category
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold text-gray-900 sm:text-3xl">
                  Other {category.name}
                </h2>
              </div>
              <Link
                href={`/products/category/${category.slug}`}
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
              >
                View all →
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.slug}
                  name={p.name}
                  slug={p.slug}
                  shortDescription={p.shortDescription}
                  image={p.image}
                  emoji={p.emoji}
                  category={category.name}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <section className="bg-gray-50 py-12">
        <div className="container-custom text-center">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
          >
            <ArrowLeft size={16} />
            View All Categories
          </Link>
        </div>
      </section>
    </>
  );
}
