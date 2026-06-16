"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { IFAQ } from "@/types";

interface FAQSectionProps {
  faqs: Pick<IFAQ, "_id" | "question" | "answer">[];
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div
          key={String(faq._id)}
          className="overflow-hidden rounded-xl border border-gray-200 bg-white"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            aria-expanded={openIndex === i}
          >
            <span className="font-medium text-gray-900 text-sm sm:text-base">
              {faq.question}
            </span>
            <ChevronDown
              size={18}
              className={cn(
                "flex-shrink-0 text-brand-600 transition-transform duration-200",
                openIndex === i && "rotate-180"
              )}
            />
          </button>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300",
              openIndex === i ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <div className="border-t border-gray-100 px-6 py-4">
              <p className="text-sm leading-relaxed text-gray-600">{faq.answer}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
