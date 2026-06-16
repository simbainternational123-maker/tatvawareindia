import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of Tatvaware.",
  robots: { index: false },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="gradient-hero pt-32 pb-16">
        <div className="container-custom">
          <h1 className="font-heading text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="mt-2 text-gray-300">Last updated: January 1, 2025</p>
        </div>
      </div>
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="prose prose-lg max-w-none prose-headings:font-heading prose-a:text-brand-600">
            <h2>1. Information We Collect</h2>
            <p>We collect information you provide directly to us, such as when you fill out our contact form or request a quote. This includes your name, email address, phone number, and message.</p>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to respond to your inquiries, send you pricing and product information, and improve our services. We do not sell, trade, or transfer your personal information to third parties.</p>

            <h2>3. Cookies</h2>
            <p>Our website uses cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings. This will not affect your ability to access our website.</p>

            <h2>4. Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>

            <h2>5. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of those websites and encourage you to read their privacy policies.</p>

            <h2>6. Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at <a href="mailto:marketing@tatvaware.com">marketing@tatvaware.com</a> or call us at +91-9267984500.</p>

            <h2>7. Changes to This Policy</h2>
            <p>We reserve the right to update this Privacy Policy at any time. Changes will be effective immediately upon posting to the website.</p>
          </div>
        </div>
      </section>
    </>
  );
}
