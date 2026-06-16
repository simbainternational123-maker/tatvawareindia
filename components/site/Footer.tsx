import Link from "next/link";
import { Phone, Mail, MapPin, Facebook, Linkedin, Instagram, Twitter, Youtube } from "lucide-react";

const productLinks = [
  { label: "Single Wall Cups", href: "/products/single-wall-cup" },
  { label: "Double Wall Cups", href: "/products/double-wall-cup" },
  { label: "Ripple Wall Cups", href: "/products/ripple-wall-cup" },
  { label: "Burger Box", href: "/products/burger-box" },
  { label: "Cup Lids", href: "/products/cup-lids" },
  { label: "Food Packaging", href: "/products/eco-friendly-food-packaging" },
];

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Contact Us", href: "/contact" },
  { label: "Certifications", href: "/certifications" },
  { label: "Eco Friendly Customization", href: "/eco-friendly-customization" },
  { label: "Blog", href: "/blog" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white font-bold text-lg">
                T
              </div>
              <div>
                <p className="font-heading text-base font-bold text-white leading-tight">
                  Tatvaware
                </p>
                <p className="text-xs text-brand-400 font-medium">Packaging Solutions</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              End-to-end packaging solutions — from custom design and material sourcing to
              production at scale. Built for brands that value quality, consistency, and thoughtful design.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-800 text-gray-400 hover:bg-brand-600 hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Products
            </h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-brand-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0 text-brand-500" />
                <span className="text-sm text-gray-400">
                  Office No. 1020 & 1021, Tower 1, 10th Floor, Assotech Business Cresterra, Sector 135, Noida
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="flex-shrink-0 text-brand-500" />
                <div className="text-sm text-gray-400">
                  <a href="tel:01204257808" className="block hover:text-brand-400 transition-colors">
                    0120-4257808
                  </a>
                  <a href="tel:+919267984500" className="block hover:text-brand-400 transition-colors">
                    +91-9267984500
                  </a>
                  <a href="tel:+919810421135" className="block hover:text-brand-400 transition-colors">
                    +91-9810421135
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="flex-shrink-0 text-brand-500" />
                <a
                  href="mailto:marketing@tatvaware.com"
                  className="text-sm text-gray-400 hover:text-brand-400 transition-colors"
                >
                  marketing@tatvaware.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="container-custom flex flex-col items-center justify-between gap-2 py-5 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Tatvaware. All Rights Reserved.</p>
          <p>
            Designed with{" "}
            <span className="text-brand-500">♻</span>{" "}
            for a sustainable future.
          </p>
        </div>
      </div>
    </footer>
  );
}
