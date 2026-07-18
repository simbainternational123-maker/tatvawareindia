"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { catalog } from "@/lib/catalog";

const productMenuItems = catalog.map((c) => ({
  label: c.name,
  href: `/products/category/${c.slug}`,
  icon: c.icon,
  items: c.products.map((p) => ({
    label: p.name,
    href: `/products/${p.slug}`,
  })),
}));

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products", hasMenu: true },
  { label: "Achievements", href: "/certifications" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(
    productMenuItems[0]?.label ?? ""
  );
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>(
    {}
  );
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setProductMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductMenuOpen(false);
    setMobileExpanded({});
  }, [pathname]);

  const activeGroup =
    productMenuItems.find((g) => g.label === activeCategory) ??
    productMenuItems[0];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white shadow-md" : "bg-white/95 backdrop-blur-sm"
      )}
    >
      {/* Top bar */}
      <div className="hidden bg-brand-700 text-white lg:block">
        <div className="container-custom flex items-center justify-end gap-6 py-1.5 text-sm">
          <a
            href="tel:+919958032869"
            className="flex items-center gap-1.5 hover:text-brand-200 transition-colors"
          >
            <Phone size={13} /> +91 9958032869
          </a>
          <a
            href="mailto:marketing@tatvaware.com"
            className="flex items-center gap-1.5 hover:text-brand-200 transition-colors"
          >
            <Mail size={13} /> marketing@tatvaware.com
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="container-custom">
        <nav className="flex h-16 items-center justify-between lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-lg">
              T
            </div>
            <div className="hidden sm:block">
              <p className="font-heading text-base font-bold leading-tight text-gray-900">
                Tatvaware
              </p>
              <p className="text-xs text-brand-600 font-medium leading-tight">
                Packaging Solutions
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-1 lg:flex" ref={menuRef}>
            {navLinks.map((link) =>
              link.hasMenu ? (
                <div key={link.label} className="relative">
                  <button
                    onClick={() => setProductMenuOpen((p) => !p)}
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      pathname.startsWith("/products")
                        ? "text-brand-600"
                        : "text-gray-700 hover:text-brand-600 hover:bg-brand-50"
                    )}
                  >
                    Products
                    <ChevronDown
                      size={15}
                      className={cn(
                        "transition-transform",
                        productMenuOpen && "rotate-180"
                      )}
                    />
                  </button>

                  {productMenuOpen && activeGroup && (
                    <div className="absolute right-0 top-full mt-2 w-[760px] rounded-xl bg-white shadow-2xl ring-1 ring-black/5 animate-slide-down z-50 overflow-hidden">
                      <div className="grid grid-cols-[260px_1fr]">
                        {/* Categories list */}
                        <div className="max-h-[70vh] overflow-y-auto bg-gray-50 py-2">
                          {productMenuItems.map((group) => {
                            const isActive = group.label === activeCategory;
                            return (
                              <button
                                key={group.label}
                                onMouseEnter={() =>
                                  setActiveCategory(group.label)
                                }
                                onClick={() => setActiveCategory(group.label)}
                                className={cn(
                                  "flex w-full items-center justify-between gap-2 px-4 py-2.5 text-left text-sm transition-colors",
                                  isActive
                                    ? "bg-white text-brand-700 font-semibold"
                                    : "text-gray-700 hover:bg-white hover:text-brand-700"
                                )}
                              >
                                <span className="flex items-center gap-2 truncate">
                                  <span>{group.icon}</span>
                                  <span className="truncate">{group.label}</span>
                                </span>
                                <ChevronRight
                                  size={14}
                                  className={cn(
                                    "shrink-0",
                                    isActive ? "text-brand-600" : "text-gray-400"
                                  )}
                                />
                              </button>
                            );
                          })}
                        </div>

                        {/* Products of active category */}
                        <div className="max-h-[70vh] overflow-y-auto p-5">
                          <Link
                            href={activeGroup.href}
                            className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 hover:text-brand-700"
                          >
                            <span>{activeGroup.icon}</span>
                            <span>{activeGroup.label}</span>
                            <ChevronRight size={14} />
                          </Link>
                          <ul className="grid grid-cols-2 gap-1">
                            {activeGroup.items.map((item) => (
                              <li key={item.href}>
                                <Link
                                  href={item.href}
                                  className="block truncate rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-brand-50 hover:text-brand-700 transition-colors"
                                >
                                  {item.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-4 border-t border-gray-100 pt-3">
                            <Link
                              href={activeGroup.href}
                              className="text-sm font-semibold text-brand-600 hover:text-brand-700"
                            >
                              View all {activeGroup.items.length} products in{" "}
                              {activeGroup.label} →
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-gray-100 bg-gray-50 px-5 py-2.5 text-center">
                        <Link
                          href="/products"
                          className="text-sm font-semibold text-brand-600 hover:text-brand-700"
                        >
                          Browse all {productMenuItems.length} categories →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-brand-600 bg-brand-50"
                      : "text-gray-700 hover:text-brand-600 hover:bg-brand-50"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 transition-colors"
            >
              Get Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen((p) => !p)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-white shadow-lg lg:hidden animate-slide-down">
          <div className="container-custom max-h-[calc(100vh-4rem)] space-y-1 overflow-y-auto pb-6 pt-2">
            {navLinks.map((link) => {
              if (!link.hasMenu) {
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      pathname === link.href
                        ? "bg-brand-50 text-brand-600"
                        : "text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              }

              return (
                <div key={link.label}>
                  <Link
                    href="/products"
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-sm font-medium",
                      pathname.startsWith("/products")
                        ? "bg-brand-50 text-brand-600"
                        : "text-gray-700 hover:bg-gray-50"
                    )}
                  >
                    {link.label} — All Categories
                  </Link>

                  <div className="mt-1 space-y-1 pl-2">
                    {productMenuItems.map((group) => {
                      const isOpen = !!mobileExpanded[group.label];
                      return (
                        <div
                          key={group.label}
                          className="overflow-hidden rounded-lg border border-gray-100"
                        >
                          <div className="flex items-stretch">
                            <Link
                              href={group.href}
                              className="flex flex-1 items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-brand-50 hover:text-brand-700"
                            >
                              <span>{group.icon}</span>
                              <span className="truncate">{group.label}</span>
                            </Link>
                            <button
                              type="button"
                              aria-label={`Toggle ${group.label} products`}
                              onClick={() =>
                                setMobileExpanded((s) => ({
                                  ...s,
                                  [group.label]: !s[group.label],
                                }))
                              }
                              className="px-3 text-gray-400 hover:bg-brand-50 hover:text-brand-600"
                            >
                              <ChevronDown
                                size={16}
                                className={cn(
                                  "transition-transform",
                                  isOpen && "rotate-180"
                                )}
                              />
                            </button>
                          </div>

                          {isOpen && (
                            <ul className="border-t border-gray-100 bg-gray-50 py-1">
                              {group.items.map((item) => (
                                <li key={item.href}>
                                  <Link
                                    href={item.href}
                                    className="block truncate px-5 py-2 text-sm text-gray-600 hover:bg-white hover:text-brand-700"
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 block w-full rounded-lg bg-brand-600 px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Get Quote on WhatsApp
            </a>
            <a
              href="tel:01204257808"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-brand-200 px-4 py-2.5 text-center text-sm font-medium text-brand-700"
            >
              <Phone size={14} /> 0120-4257808
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
