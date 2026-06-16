"use client";

import { SiWhatsapp } from 'react-icons/si';

export function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919267984500";
  const message = encodeURIComponent(
    "Hello! I'd like to inquire about your eco-friendly packaging products."
  );

  return (
    <a
      href={`https://wa.me/${number}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1ebe5d] transition-all duration-200 hover:scale-110"
    >
      <SiWhatsapp size={26} fill="white" />
    </a>
  );
}
