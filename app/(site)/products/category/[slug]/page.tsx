import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/site/ProductCard";
import { PageBanner } from "@/components/site/PageBanner";
import { catalog, getCategoryBySlug } from "@/lib/catalog";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return catalog.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: `${category.name} | Tatvaware`,
    description: category.shortDescription,
    openGraph: {
      title: `${category.name} | Eco-Friendly Packaging`,
      description: category.shortDescription,
    },
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  return (
    <>
      <PageBanner
        eyebrow="Category"
        title={`${category.icon}  ${category.name}`}
        backgroundImage={category.image}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: category.name },
        ]}
      />

      {/* Subheader */}
      <section className="bg-white py-8">
        <div className="container-custom">
          <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-base leading-relaxed text-gray-600">
                {category.shortDescription}
              </p>
              <p className="mt-2 text-sm font-semibold text-brand-700">
                {category.products.length} products in this category
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition-colors"
            >
              <ArrowLeft size={16} />
              All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.products.map((p) => (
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

      {/* CTA */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-center text-white">
            <h2 className="font-heading text-3xl font-bold">
              Need a Custom Quote on {category.name}?
            </h2>
            <p className="mt-3 text-brand-200 max-w-xl mx-auto">
              Get bulk pricing, custom branding and quick delivery. MOQ 5,000 units
              for most lines.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi! I'm interested in your ${category.name} range. Please share pricing and MOQ details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-brand-700 hover:bg-gray-50 transition-colors"
              >
                WhatsApp for Quote
              </a>
              <Link
                href="/contact"
                className="rounded-xl border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
