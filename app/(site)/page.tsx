import type { Metadata } from "next";
import Link from "next/link";
import {
  Leaf,
  Truck,
  Award,
  HeadphonesIcon,
  Eye,
  Printer,
  PackageCheck,
  Recycle,
} from "lucide-react";
import { HeroSlider } from "@/components/site/HeroSlider";
import { CategoryCard } from "@/components/site/CategoryCard";
import { ServiceCard } from "@/components/site/ServiceCard";
import { TestimonialCard } from "@/components/site/TestimonialCard";
import { FAQSection } from "@/components/site/FAQSection";
import { SectionHeader } from "@/components/site/SectionHeader";
import { catalog } from "@/lib/catalog";
import { connectDB } from "@/lib/mongoose";
import { TestimonialModel } from "@/models/Testimonial";
import { FAQModel } from "@/models/FAQ";
import type { ITestimonial, IFAQ } from "@/types";

export const metadata: Metadata = {
  title: "Tatvaware | End-to-End Custom Packaging Solutions",
  description:
    "Tatvaware delivers end-to-end packaging solutions — custom design, material sourcing, and production at scale — for hospitality brands and D2C businesses that value quality and thoughtful design.",
};

const services = [
  {
    icon: Leaf,
    title: "Eco-Friendly Orders",
    description:
      "Sustainable paper cups and custom disposable packaging for small or large quantities, with full eco certifications.",
  },
  {
    icon: Truck,
    title: "Rapid Delivery",
    description:
      "Get your disposable paper cups ready in 15 days or less. Express options for urgent orders.",
  },
  {
    icon: PackageCheck,
    title: "Indian Craftsmanship",
    description:
      "Locally crafted in Noida NCR, guaranteeing swift and convenient access throughout India.",
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description:
      "Our design team provides customized solutions with personalized attention for every client.",
  },
  {
    icon: Eye,
    title: "3D Preview Experience",
    description:
      "Visualize your custom packaging with digital 3D rendering before placing a bulk order.",
  },
  {
    icon: Printer,
    title: "Top-notch Printing",
    description:
      "Litho & Flexo printing ensures unmatched color quality and superior resolution on every cup.",
  },
];

const defaultTestimonials = [
  {
    _id: "1",
    name: "Aman Kumar",
    content:
      "Impressed by Tatvaware paper food boxes! Durable, leak-proof, and environmentally friendly.",
    rating: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "published" as const,
    order: 1,
  },
  {
    _id: "2",
    name: "Prabhat Mishra",
    content:
      "Thrilled to have found Tatvaware. Their products exceed expectations, offering both functionality and sustainability.",
    rating: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "published" as const,
    order: 2,
  },
  {
    _id: "3",
    name: "Shivangni Pandey",
    role: "Cafe Owner",
    content:
      "Tatvaware eco-friendly paper lids are a brilliant addition to our business. Highly recommend!",
    rating: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "published" as const,
    order: 3,
  },
  {
    _id: "4",
    name: "Nitin Singh",
    content:
      "We appreciate their dedication to crafting high-quality recyclable paper cups for our restaurant chain.",
    rating: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "published" as const,
    order: 4,
  },
  {
    _id: "5",
    name: "Sanskriti Chauhan",
    role: "Eco-conscious Cafe Owner",
    content:
      "Tatvaware recyclable paper cups are a game-changer for our eco-conscious cafe. Perfect quality!",
    rating: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
    status: "published" as const,
    order: 5,
  },
];

const defaultFAQs = [
  {
    _id: "1",
    question: "Are your paper cups suitable for both hot and cold beverages?",
    answer:
      "Yes! Our paper cups are designed to handle both hot and cold beverages, including tea, coffee, juices, sodas, milkshakes, and water.",
    status: "published" as const,
    order: 1,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "2",
    question: "What is the minimum order quantity?",
    answer:
      "Our minimum order quantity is 5,000 cups per size/design. We cater to both small and large businesses.",
    status: "published" as const,
    order: 2,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "3",
    question: "What are the delivery timelines?",
    answer:
      "For orders under 50,000 units: 7–10 working days. For orders of 50,000+ units: 2–3 weeks. We also offer express delivery options.",
    status: "published" as const,
    order: 3,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "4",
    question: "What are the design/printing fees?",
    answer:
      "Simple designs are complimentary. Complex designs start at Rs. 1,000 + GST. You get a 3D digital preview before production.",
    status: "published" as const,
    order: 4,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    _id: "5",
    question: "Can I request sample cups before placing a bulk order?",
    answer:
      "Yes, sample cups are available upon request. Contact us via WhatsApp or email to arrange a sample delivery.",
    status: "published" as const,
    order: 5,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

async function getData() {
  try {
    await connectDB();
    const [testimonials, faqs] = await Promise.all([
      TestimonialModel.find({ status: "published" })
        .sort({ order: 1 })
        .limit(5)
        .lean() as Promise<ITestimonial[]>,
      FAQModel.find({ status: "published" })
        .sort({ order: 1 })
        .lean() as Promise<IFAQ[]>,
    ]);
    return { testimonials, faqs };
  } catch {
    return { testimonials: [], faqs: [] };
  }
}

export default async function HomePage() {
  const { testimonials, faqs } = await getData();

  const displayTestimonials =
    testimonials.length > 0 ? testimonials : defaultTestimonials;
  const displayFAQs = faqs.length > 0 ? faqs : defaultFAQs;

  return (
    <>
      {/* Hero */}
      <HeroSlider />

      {/* About strip */}
      <section className="bg-brand-600 py-6">
        <div className="container-custom flex flex-wrap items-center justify-between gap-4 text-white">
          {[
            { icon: Recycle, text: "100% Eco-Friendly Materials" },
            { icon: Award, text: "ISO Certified Quality" },
            { icon: Truck, text: "PAN India Delivery" },
            { icon: Leaf, text: "Biodegradable Packaging" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm font-medium">
              <Icon size={18} className="flex-shrink-0" />
              {text}
            </div>
          ))}
        </div>
      </section>

      {/* About section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="About Tatvaware"
                title="Premier Eco-Friendly Packaging Manufacturer"
                subtitle="A distinguished name in sustainable packaging solutions, specializing in eco-friendly paper cups and disposable packaging for the food and beverage industry."
                align="left"
              />
              <div className="mt-8 space-y-4">
                {[
                  "Advanced barrier materials for extended shelf life",
                  "Eco-friendly recycling options for every product",
                  "Significant reduction in ecological footprint",
                  "Custom branding with Litho & Flexo printing",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100">
                      <Leaf size={11} className="text-brand-600" />
                    </div>
                    <p className="text-sm text-gray-600">{point}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <Link
                  href="/about-us"
                  className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
                >
                  Learn More
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-brand-200 px-6 py-3 text-sm font-semibold text-brand-600 hover:bg-brand-50 transition-colors"
                >
                  Contact Us
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-brand-50 to-brand-100">
                <div className="flex h-full items-center justify-center text-8xl">♻️</div>
              </div>
              {/* Floating stats */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-5 shadow-xl ring-1 ring-gray-100">
                <p className="font-heading text-3xl font-bold text-brand-600">500+</p>
                <p className="text-xs text-gray-500 mt-0.5">Happy Clients</p>
              </div>
              <div className="absolute -top-6 -right-6 rounded-2xl bg-brand-600 p-5 text-white shadow-xl">
                <p className="font-heading text-3xl font-bold">15+</p>
                <p className="text-xs opacity-80 mt-0.5">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Browse by Category"
            title="Complete Food Packaging Range"
            subtitle="From beverage cups to specialty hampers — explore 16 categories of food packaging products built for every business need."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
            >
              View All Categories
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Exceptional Services That Set Us Apart"
            subtitle="Every order is backed by our commitment to quality, speed, and sustainability."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Client Stories"
            title="What Our Customers Say"
            subtitle="Trusted by hundreds of businesses across India for eco-friendly packaging."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* {displayTestimonials.slice(0, 6).map((t) => (
              <TestimonialCard
                key={String(t._id)}
                name={t.name}
                company={t.company}
                role={t.role}
                avatar={t.avatar}
                content={t.content}
                rating={t.rating}
              />
            ))} */}
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="gradient-hero py-20">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
            Ready to Make the Switch to Eco-Friendly?
          </h2>
          <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
            Get a custom quote for your business. Minimum order 5,000 units.
            Delivery across India in 7–15 working days.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-xl bg-white px-8 py-3.5 text-sm font-semibold text-brand-700 hover:bg-gray-50 transition-colors shadow-lg"
            >
              Get a Free Quote
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/30 px-8 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                eyebrow="FAQs"
                title="Frequently Asked Questions"
                subtitle="Everything you need to know about our products and process."
                align="left"
              />
              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
                >
                  Still have questions? Contact us →
                </Link>
              </div>
            </div>
            <FAQSection faqs={displayFAQs} />
          </div>
        </div>
      </section>
    </>
  );
}
