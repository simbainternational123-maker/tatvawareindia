import type { Metadata } from "next";
import { CheckCircle2, Award } from "lucide-react";
import { SectionHeader } from "@/components/site/SectionHeader";

export const metadata: Metadata = {
  title: "Certifications & Achievements | ISO Certified Packaging Manufacturer",
  description:
    "Tatvaware holds ISO certifications and food-safety accreditations ensuring the highest quality eco-friendly paper cups and packaging solutions.",
};

const certifications = [
  { name: "ISO 9001:2015", body: "International Organization for Standardization", desc: "Quality Management System certification ensuring consistent quality across all our production processes." },
  { name: "FSC Certified", body: "Forest Stewardship Council", desc: "Confirms our paper materials are sourced from responsibly managed forests, supporting sustainable forestry." },
  { name: "FSSAI Approved", body: "Food Safety and Standards Authority of India", desc: "All our food-contact products meet FSSAI standards for food safety and hygiene." },
  { name: "FDA Compliant", body: "Food and Drug Administration", desc: "Our materials and coatings comply with FDA regulations for food contact materials." },
];

const achievements = [
  { year: "2024", title: "Top Eco-Friendly Packaging Brand", body: "Recognized by India Packaging Awards as one of the top 10 eco-friendly packaging manufacturers." },
  { year: "2023", title: "50 Million Cups Milestone", body: "Achieved cumulative production of 50 million eco-friendly cups, a landmark in our sustainability journey." },
  { year: "2022", title: "Export Excellence Award", body: "Received export excellence recognition for eco-friendly paper cups delivered to international markets." },
  { year: "2021", title: "ISO 9001:2015 Recertification", body: "Successfully recertified for another 3-year cycle, demonstrating our commitment to quality." },
];

export default function CertificationsPage() {
  return (
    <>
      <section className="gradient-hero pt-32 pb-20">
        <div className="container-custom text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-300">
            Quality Assured
          </p>
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">
            Certifications & Achievements
          </h1>
          <p className="mt-4 text-gray-300 max-w-xl mx-auto">
            Our certifications demonstrate our unwavering commitment to quality, food safety,
            and environmental responsibility.
          </p>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <SectionHeader eyebrow="Certifications" title="Our Quality Credentials" />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div key={cert.name} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-gray-900">{cert.name}</h3>
                  <p className="text-xs text-brand-600 font-medium mt-0.5">{cert.body}</p>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader eyebrow="Milestones" title="Our Achievements Timeline" />
          <div className="mt-12 relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-brand-100 hidden sm:block" />
            <div className="space-y-8">
              {achievements.map((ach) => (
                <div key={ach.year} className="sm:flex gap-8 items-start">
                  <div className="relative flex-shrink-0 hidden sm:flex items-center justify-center">
                    <div className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-white text-xs font-bold">
                      <CheckCircle2 size={16} />
                    </div>
                  </div>
                  <div className="rounded-2xl bg-gray-50 p-6 flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-brand-600">{ach.year}</span>
                    <h3 className="mt-1 font-heading text-base font-semibold text-gray-900">{ach.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{ach.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
