"use client";

import Link from "next/link";
import { ClipboardList } from "lucide-react";
import { useQuoteCount } from "@/lib/quote-store";

export function QuoteFloatingBar() {
  const count = useQuoteCount();

  if (count === 0) return null;

  return (
    <Link
      href="/quote"
      aria-label={`View quote list (${count} items)`}
      className="fixed bottom-24 right-6 z-40 flex items-center gap-2 rounded-full bg-brand-600 pl-4 pr-5 py-3 text-white shadow-lg hover:bg-brand-700 hover:scale-105 transition-all duration-200"
    >
      <span className="relative flex h-7 w-7 items-center justify-center">
        <ClipboardList size={20} />
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-white px-1 text-[11px] font-bold text-brand-700">
          {count}
        </span>
      </span>
      <span className="text-sm font-semibold">View Quote List</span>
    </Link>
  );
}
