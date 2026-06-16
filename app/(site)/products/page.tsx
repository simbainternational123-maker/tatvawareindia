import type { Metadata } from "next";
import { CategoryCard } from "@/components/site/CategoryCard";
import { PageBanner } from "@/components/site/PageBanner";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "All Product Categories | Tatvaware",
  description:
    "Browse our complete range of food packaging categories — beverage, takeaway, bakery, fast food, eco-friendly, cloud kitchen, standy pouches and tin containers.",
};

export default function ProductsPage() {
  const totalProducts = catalog.reduce((n, c) => n + c.products.length, 0);

  return (
    <>
      <PageBanner
        eyebrow="Our Products"
        title="Complete Food Packaging Range"
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      {/* Intro */}
      <section className="bg-white py-8">
        <div className="container-custom text-center">
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            {catalog.length} curated categories spanning {totalProducts}+ products —
            from cups and containers to pouches and tins. Custom branding available
            on every line.
          </p>
        </div>
      </section>

      {/* Categories grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {catalog.map((c) => (
              <CategoryCard
                key={c.slug}
                name={c.name}
                slug={c.slug}
                shortDescription={c.shortDescription}
                icon={c.icon}
                image={c.image}
                productCount={c.products.length}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Customization CTA */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 p-10 text-center text-white">
            <h2 className="font-heading text-3xl font-bold">Need Custom Packaging?</h2>
            <p className="mt-3 text-brand-200 max-w-xl mx-auto">
              We offer fully customized packaging with your logo, brand colors, and design.
              MOQ 5,000 units. Free simple designs.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-brand-700 hover:bg-gray-50 transition-colors"
              >
                WhatsApp for Quote
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
