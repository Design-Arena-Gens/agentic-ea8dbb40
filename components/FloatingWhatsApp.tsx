"use client";
import Link from "next/link";

export default function FloatingWhatsApp() {
  const phone = "919876543210"; // +91 98765 43210
  const text = encodeURIComponent("Hello! I would like to book a service.");
  return (
    <Link
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-lg transition hover:brightness-110"
      aria-label="WhatsApp"
    >
      <span>??</span>
      <span className="hidden sm:inline">WhatsApp</span>
    </Link>
  );
}
