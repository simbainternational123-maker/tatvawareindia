import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface Crumb {
  label: string;
  href?: string;
}

interface PageBannerProps {
  title: string;
  eyebrow?: string;
  crumbs: Crumb[];
  backgroundImage?: string;
}

export function PageBanner({
  title,
  eyebrow,
  crumbs,
  backgroundImage,
}: PageBannerProps) {
  if (backgroundImage) {
    return (
      <section className="relative flex min-h-[420px] flex-col justify-end overflow-hidden pt-28 pb-10 lg:min-h-[520px] lg:pt-36 lg:pb-14">
        <Image
          src={backgroundImage}
          alt=""
          fill
          priority
          aria-hidden="true"
          sizes="100vw"
          className="object-cover"
        />
        {/* Dark gradient — image visible at top, text legible at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
        {/* Subtle brand tint */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/40 to-transparent" />
        <div className="container-custom relative">
          {eyebrow && (
            <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-200 drop-shadow">
              {eyebrow}
            </p>
          )}
          <h1 className="font-heading text-3xl font-bold text-white drop-shadow-md sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <nav className="mt-4 flex flex-wrap items-center gap-1.5 text-sm text-brand-100 drop-shadow">
            {crumbs.map((c, i) => {
              const isLast = i === crumbs.length - 1;
              return (
                <span
                  key={`${c.label}-${i}`}
                  className="flex items-center gap-1.5"
                >
                  {c.href && !isLast ? (
                    <Link
                      href={c.href}
                      className="hover:text-white transition-colors"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-white font-medium" : ""}>
                      {c.label}
                    </span>
                  )}
                  {!isLast && (
                    <ChevronRight size={14} className="text-brand-300" />
                  )}
                </span>
              );
            })}
          </nav>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 pt-28 pb-8 lg:pt-36 lg:pb-10">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      <div className="container-custom relative">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-200">
            {eyebrow}
          </p>
        )}
        <h1 className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <nav className="mt-3 flex flex-wrap items-center gap-1.5 text-sm text-brand-100">
          {crumbs.map((c, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <span key={`${c.label}-${i}`} className="flex items-center gap-1.5">
                {c.href && !isLast ? (
                  <Link
                    href={c.href}
                    className="hover:text-white transition-colors"
                  >
                    {c.label}
                  </Link>
                ) : (
                  <span className={isLast ? "text-white font-medium" : ""}>
                    {c.label}
                  </span>
                )}
                {!isLast && (
                  <ChevronRight size={14} className="text-brand-300" />
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
