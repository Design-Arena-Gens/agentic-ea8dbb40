"use client";
import { useLang } from "@/components/LanguageProvider";

export default function AboutPage() {
  const { t } = useLang();
  return (
    <main className="container-tight py-10">
      <h1 className="mb-4 text-3xl font-semibold">{t("about_title")}</h1>
      <p className="max-w-3xl text-zinc-700">{t("about_body")}</p>
      <div className="mt-6 rounded-xl border border-black/5 bg-white p-5 shadow-sm">
        <div className="text-sm text-zinc-600">
          Location: Pocket 1, DDA SFA Flat, Dwarka Sector 05, Delhi - 110075
        </div>
        <div className="text-sm text-zinc-600">Phone: +91 98765 43210</div>
        <div className="text-sm text-zinc-600">Hours: Mon-Sat 10 AM - 8 PM, Sunday Closed</div>
        <div className="text-sm text-zinc-600">Rating: 4.8? (53 reviews)</div>
      </div>
    </main>
  );
}
