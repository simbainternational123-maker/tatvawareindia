import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { SectionHeader } from "@/components/site/SectionHeader";

export const metadata: Metadata = {
  title: "Contact Us | Get a Quote for Eco-Friendly Packaging",
  description:
    "Contact Tatvaware for custom packaging solutions. Reach us at marketing@tatvaware.com or via WhatsApp for a quote. Located at Assotech Business Cresterra, Sector 135, Noida.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Our Address",
    lines: ["Office NO 1020 & 1021, Tower 1, 10th floor, Assotech Business Cresterra", "Sector 135, Noida"],
  },
  {
    icon: Phone,
    title: "Phone Numbers",
    lines: ["0120-4257808", "+91-9267984500", "+91-9810421135"],
    href: "tel:+919267984500",
  },
  {
    icon: Mail,
    title: "Email Address",
    lines: ["marketing@tatvaware.com"],
    href: "mailto:marketing@tatvaware.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon – Sat: 9:00 AM – 6:00 PM", "Sunday: Closed"],
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-300">
            Get In Touch
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            Reach out for product inquiries, custom orders, bulk pricing, or sample requests.
            Our team typically responds within 2 hours on business days.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            {/* Contact info */}
            <div className="space-y-5">
              <h2 className="font-heading text-xl font-bold text-gray-900">Contact Information</h2>
              {contactInfo.map(({ icon: Icon, title, lines, href }) => (
                <div
                  key={title}
                  className="flex gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                      {title}
                    </p>
                    {lines.map((line) =>
                      href ? (
                        <a
                          key={line}
                          href={href}
                          className="block text-sm text-gray-700 hover:text-brand-600 transition-colors"
                        >
                          {line}
                        </a>
                      ) : (
                        <p key={line} className="text-sm text-gray-700">{line}</p>
                      )
                    )}
                  </div>
                </div>
              ))}

              {/* WhatsApp button */}
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I'd like to get a quote for eco-friendly packaging.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366] py-3.5 text-sm font-semibold text-white hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp Us Directly
              </a>
            </div>

            {/* Contact form */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
                <SectionHeader
                  eyebrow="Send a Message"
                  title="Let's Talk About Your Requirements"
                  subtitle="Fill in the form and our team will get back to you within 24 hours."
                  align="left"
                />
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="mt-10 overflow-hidden rounded-2xl shadow-sm ring-1 ring-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3506.46707878086!2d77.39909837616793!3d28.49559177573982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce85d8bf0a5b7%3A0xd4eb215351978c4!2sTATVAWARE%20INDIA%20PRIVATE%20LIMITED!5e0!3m2!1sen!2sin!4v1778055463084!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tatvaware Location"
            />
          </div>
        </div>
      </section>
    </>
  );
}
