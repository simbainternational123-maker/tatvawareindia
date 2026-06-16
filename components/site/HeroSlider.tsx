"use client";

import Link from "next/link";
import poster from "../../public/images/ban1.webp";

// Drop your hero video at: public/videos/hero.mp4
// (Optionally also public/videos/hero.webm for better compression on Chrome/Firefox)
const VIDEO_SRC = "/videos/hero.mp4";
const VIDEO_SRC_WEBM = "/videos/hero.webm";

export function HeroSlider() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gray-900">
      {/* Background video */}
      <div className="absolute inset-0 z-0">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster.src}
        >
          <source src={VIDEO_SRC_WEBM} type="video/webm" />
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-black/50" />
        {/* Brand gradient overlay */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-brand-950/85 via-brand-900/40 to-transparent" /> */}
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-10 opacity-[0.03] pointer-events-none">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="container-custom relative z-20 py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-600/20 px-4 py-1.5 backdrop-blur-md border border-white/10">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            <span className="text-sm font-medium text-brand-100">
              Use. Recycle. Reuse.
            </span>
          </div>

          {/* Text Content */}
          <div className="space-y-4">
            <p className="text-lg font-medium text-brand-300">
              Eco-Friendly Innovations
            </p>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
              Packaging That Builds Brands
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-200 max-w-xl">
              7+ years of experience/ 500+customers. 200 plus products delivered.
            </p>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-brand-500 px-7 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-brand-400 transition-all duration-200 hover:scale-105"
            >
              Explore Products
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border border-white/30 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/10 transition-all duration-200"
            >
              Get a Quote
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/10 pt-10 max-w-lg">
            {[
              { value: "15+", label: "Years Experience" },
              { value: "500+", label: "Happy Clients" },
              { value: "50M+", label: "Cups Delivered" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-2xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
