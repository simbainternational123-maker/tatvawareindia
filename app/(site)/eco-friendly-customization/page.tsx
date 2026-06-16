import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Printer, Palette, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";

export const metadata: Metadata = {
  title: "Eco-Friendly Customization | Custom Printed Paper Cups & Packaging",
  description:
    "Customize eco-friendly paper cups and packaging with your logo and brand colors. Litho & Flexo printing, 3D preview, free simple designs. MOQ 5,000 units.",
};

const steps = [
  { step: "01", title: "Share Your Requirements", desc: "Tell us about your brand, colors, logo, and the products you need. Our design team will guide you." },
  { step: "02", title: "Get a 3D Preview", desc: "Receive a photorealistic 3D digital rendering of your custom packaging before any production begins." },
  { step: "03", title: "Approve & Print", desc: "Once you approve the design, we go into production using Litho or Flexo printing for vivid results." },
  { step: "04", title: "Deliver to Your Door", desc: "Your custom-branded, eco-friendly packaging is delivered PAN India in 7–15 working days." },
];

const printMethods = [
  { icon: Printer, name: "Litho Printing", desc: "Photo-quality results with up to 4-color reproduction. Best for complex logos and photographic designs.", ideal: "Premium brands, detailed artwork" },
  { icon: Palette, name: "Flexo Printing", desc: "Cost-effective high-volume printing ideal for simpler designs and spot colors.", ideal: "Large volumes, solid color logos" },
];

export default function EcoFriendlyCustomizationPage() {
  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-300">
            Your Brand, Our Packaging
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Eco-Friendly Customization
          </h1>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
            Enhance your brand identity with custom-printed eco-friendly packaging.
            3D preview included. Free simple designs. MOQ: 5,000 units.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi! I'd like to customize eco-friendly packaging for my brand.")}`}
              className="rounded-xl bg-[#25D366] px-8 py-3.5 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
            >
              Start Customization
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader eyebrow="Our Process" title="How It Works — 4 Simple Steps" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.step} className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-gray-100">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 text-white font-heading text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="font-heading text-base font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader eyebrow="Printing Methods" title="Litho & Flexo Printing" subtitle="We offer two professional printing technologies to match your brand needs and budget." />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {printMethods.map(({ icon: Icon, name, desc, ideal }) => (
              <div key={name} className="rounded-2xl border border-gray-100 bg-gray-50 p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon size={24} />
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900">{name}</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{desc}</p>
                <div className="mt-4 rounded-lg bg-brand-50 px-4 py-2">
                  <span className="text-xs font-semibold text-brand-700">Ideal for: </span>
                  <span className="text-xs text-brand-700">{ideal}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader eyebrow="Pricing" title="Design Fee Structure" />
          <div className="mt-10 max-w-2xl mx-auto">
            {[
              { type: "Simple Design", price: "FREE", desc: "Logo placement, single color, basic text — complimentary design service." },
              { type: "Complex Design", price: "₹1,000 + GST", desc: "Multi-color, detailed artwork, custom illustrations, and photo-quality designs." },
              { type: "3D Preview", price: "Included", desc: "Photorealistic 3D rendering of your product before production for all custom orders." },
            ].map((item) => (
              <div key={item.type} className="flex items-start gap-4 rounded-xl bg-white p-5 mb-3 shadow-sm ring-1 ring-gray-100">
                <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0 text-brand-600" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-900 text-sm">{item.type}</p>
                    <span className="font-heading font-bold text-brand-600 text-sm">{item.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-hero py-20">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 mb-4 rounded-full bg-white/10 px-4 py-2">
            <Eye size={16} className="text-brand-300" />
            <span className="text-sm text-brand-200">3D Preview Included</span>
          </div>
          <h2 className="font-heading text-3xl font-bold text-white">
            Ready to Brand Your Packaging?
          </h2>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            MOQ: 5,000 units | Delivery in 7–15 working days | PAN India shipping
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-brand-700 hover:bg-gray-50 transition-colors">
              Request a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
