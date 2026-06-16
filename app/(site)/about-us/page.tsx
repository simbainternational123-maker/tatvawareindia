import type { Metadata } from "next";
import Link from "next/link";
import {
  Leaf,
  Award,
  Users,
  Factory,
  CheckCircle2,
  Target,
  Eye,
} from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ServiceCard } from "@/components/site/ServiceCard";

export const metadata: Metadata = {
  title: "About Us | Tatvaware",
  description:
    "At Tatvaware, we believe packaging is more than just a box—it’s the first physical interaction a customer has with your brand. We provide end-to-end packaging solutions, helping businesses move from idea to execution with clarity and efficiency. Whether it’s developing custom designs, sourcing the right materials, or managing production at scale, we ensure every detail is handled with precision. Our focus is simple: create packaging that looks right, works flawlessly, and supports your growth. From premium hospitality brands to emerging D2C businesses, Tatvaware partners with companies that value quality, consistency, and thoughtful design.",
};

const values = [
  {
    icon: Leaf,
    title: "Eco-Friendly Excellence",
    description:
      "Every product we make is designed to minimize environmental impact. We use responsibly sourced, FSC-certified materials.",
  },
  {
    icon: Award,
    title: "Premium Quality Assurance",
    description:
      "Rigorous quality checks at every production stage ensure food-grade safety and structural integrity.",
  },
  {
    icon: Factory,
    title: "Local Excellence",
    description:
      "Manufactured in Noida NCR, providing swift access across Delhi NCR and PAN India delivery.",
  },
  {
    icon: Target,
    title: "Innovative Solutions",
    description:
      "From 3D design previews to custom Litho & Flexo printing, we push the boundaries of packaging technology.",
  },
  {
    icon: Eye,
    title: "Environmental Responsibility",
    description:
      "Our unwavering commitment to sustainability drives every decision — from material sourcing to delivery.",
  },
  {
    icon: Users,
    title: "Customized Solutions",
    description:
      "Available in various sizes and designs with full branding support for businesses of every scale.",
  },
];

const machines = [
  {
    name: "Die Cutting Machine",
    desc: "Precision die cutting for consistent shapes and sizes across every batch.",
    icon: "⚙️",
  },
  {
    name: "Cup Machine",
    desc: "High-speed automated cup forming with tight tolerances for leak-proof seals.",
    icon: "🏭",
  },
  {
    name: "Printing Machine",
    desc: "Litho and Flexo printing for vivid, high-resolution multi-color branding.",
    icon: "🖨️",
  },
];

const stats = [
  { value: "15+", label: "Years of Experience" },
  { value: "500+", label: "Satisfied Clients" },
  { value: "50M+", label: "Cups Manufactured" },
  { value: "9", label: "Product Categories" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-300">
            Our Story
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            About Tatvaware
          </h1>
          <p className="mt-6 text-lg text-gray-300 max-w-3xl mx-auto">
            Packaging is more than just a box — it&apos;s the first physical
            interaction a customer has with your brand. We help businesses move
            from idea to execution with clarity and precision.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-4xl font-bold text-brand-600">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company overview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div>
              <SectionHeader
                eyebrow="About The Company"
                title="Sustainable Packaging, Crafted with Purpose"
                align="left"
              />
              <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
                <p>
                  At Tatvaware, we believe packaging is more than just a
                  box—it’s the first physical interaction a customer has with
                  your brand. We provide end-to-end packaging solutions, helping
                  businesses move from idea to execution with clarity and
                  efficiency. Whether it’s developing custom designs, sourcing
                  the right materials, or managing production at scale, we
                  ensure every detail is handled with precision.
                </p>
                <p>
                  Our focus is simple: create packaging that looks right, works
                  flawlessly, and supports your growth. From premium hospitality
                  brands to emerging D2C businesses, Tatvaware partners with
                  companies that value quality, consistency, and thoughtful
                  design.
                </p>
                {/* <p>
                  Every product is manufactured in Noida, Uttar Pradesh,
                  ensuring fast delivery across Delhi NCR and all of India. We
                  serve cafes, restaurants, corporate offices, event companies,
                  and FMCG brands.
                </p> */}
              </div>
              <div className="mt-8 space-y-3">
                {[
                  "Responsibly sourced, FSC-certified paper materials",
                  "Advanced barrier coating for hot & cold beverages",
                  "Custom Litho & Flexo printing with 3D preview",
                  "MOQ: 5,000 units | Delivery in 7–15 working days",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <CheckCircle2
                      size={18}
                      className="flex-shrink-0 text-brand-600"
                    />
                    <span className="text-sm text-gray-600">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100 p-10">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Established", value: "2009" },
                  { label: "Location", value: "Noida, UP" },
                  { label: "Capacity", value: "50M/year" },
                  { label: "Certifications", value: "ISO, FSC" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl bg-white p-4 shadow-sm text-center"
                  >
                    <p className="font-heading text-xl font-bold text-brand-600">
                      {item.value}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Six Pillars of Our Excellence"
            subtitle="Our core values shape every product we make and every relationship we build."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((val) => (
              <ServiceCard key={val.title} {...val} />
            ))}
          </div>
        </div>
      </section>

      {/* Production machines */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Our Infrastructure"
            title="Production Machines & Technology"
            subtitle="State-of-the-art machinery enables consistent quality at scale."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {machines.map((m) => (
              <div
                key={m.name}
                className="rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm"
              >
                <div className="mb-4 text-5xl">{m.icon}</div>
                <h3 className="font-heading text-base font-semibold text-gray-900">
                  {m.name}
                </h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-20">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl font-bold text-white">
            Partner With Us for Sustainable Packaging
          </h2>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            Join 500+ businesses making the switch to eco-friendly packaging.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-brand-700 hover:bg-gray-50 transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              href="/products"
              className="rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
