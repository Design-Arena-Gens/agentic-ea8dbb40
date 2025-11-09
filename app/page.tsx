"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export default function Home() {
  const { t } = useLang();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    setStatus("loading");
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <main>
      {/* HERO */}
      <section className="bg-muted">
        <div className="container-tight grid gap-10 py-10 md:grid-cols-2 md:py-16">
          <div className="flex flex-col justify-center gap-5">
            <div className="badge w-fit">? 4.8 (53 {t("rating_label")})</div>
            <h1 className="text-3xl font-semibold text-zinc-900 md:text-4xl">
              {t("hero_headline")}
            </h1>
            <p className="text-zinc-700">
              {t("hero_sub")} <span className="ml-2 text-zinc-500">Pocket 1, DDA SFA Flat, Dwarka Sector 05, Delhi - 110075</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="tel:+919876543210" className="btn-outline">?? {t("call_now")}</Link>
              <Link href="https://wa.me/919876543210" target="_blank" className="btn-outline">?? {t("whatsapp_us")}</Link>
              <Link href="#booking" className="btn-primary">?? {t("book_now")}</Link>
            </div>
            <div className="text-sm text-zinc-600">
              Mon-Sat 10 AM - 8 PM ? Sunday Closed ? +91 98765 43210
            </div>
          </div>
          <div className="flex items-center justify-center">
            {/* Simple SVG illustration */}
            <svg width="320" height="220" viewBox="0 0 320 220" role="img" aria-label="Technician illustration">
              <rect x="0" y="0" width="320" height="220" rx="16" fill="#eaf1ff" />
              <circle cx="80" cy="70" r="32" fill="#3478f6" />
              <rect x="140" y="40" width="150" height="90" rx="8" fill="#fc8126" opacity="0.9" />
              <rect x="60" y="130" width="200" height="12" rx="6" fill="#c6d7ff" />
              <rect x="60" y="150" width="160" height="12" rx="6" fill="#c6d7ff" />
              <rect x="60" y="170" width="120" height="12" rx="6" fill="#c6d7ff" />
            </svg>
          </div>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="container-tight py-12" id="services">
        <h2 className="mb-6 text-2xl font-semibold">{t("services_title")}</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "?", titleKey: "service_wiring", href: "/services#wiring" },
            { icon: "??", titleKey: "service_repair", href: "/services#repair" },
            { icon: "??", titleKey: "service_install", href: "/services#installation" },
            { icon: "???", titleKey: "service_maintain", href: "/services#maintenance" },
          ].map((s) => (
            <Link
              key={s.titleKey}
              href={s.href}
              className="group rounded-xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <div className="mb-3 text-2xl">{s.icon}</div>
              <div className="font-medium text-zinc-900 group-hover:text-primary">{t(s.titleKey)}</div>
              <div className="mt-1 text-sm text-zinc-600">Dwarka ? Quick response ? Fair pricing</div>
            </Link>
          ))}
        </div>
      </section>

      {/* BOOKING FORM */}
      <section id="booking" className="bg-muted py-12">
        <div className="container-tight">
          <h2 className="mb-2 text-2xl font-semibold">{t("contact_title")}</h2>
          <p className="mb-6 text-zinc-600">{t("contact_desc")}</p>
          {status === "success" && (
            <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-green-700">
              {t("thank_you")}
            </div>
          )}
          <form onSubmit={submit} className="grid gap-4 rounded-xl border border-black/5 bg-white p-5 shadow-sm md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm text-zinc-700">{t("name")}</label>
              <input name="name" required className="rounded-md border border-black/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm text-zinc-700">{t("phone")}</label>
              <input name="phone" inputMode="tel" required className="rounded-md border border-black/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <label className="text-sm text-zinc-700">{t("address")}</label>
              <input name="address" className="rounded-md border border-black/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="grid gap-2">
              <label className="text-sm text-zinc-700">{t("service_type")}</label>
              <select name="service" className="rounded-md border border-black/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary">
                <option>Electrical Wiring</option>
                <option>Appliance Repair</option>
                <option>Installation</option>
                <option>Maintenance</option>
              </select>
            </div>
            <div className="grid gap-2 md:col-span-2">
              <label className="text-sm text-zinc-700">{t("message")}</label>
              <textarea name="message" rows={4} className="rounded-md border border-black/10 px-3 py-2 outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div className="md:col-span-2">
              <button disabled={status === "loading"} className="btn-primary">
                {status === "loading" ? "?" : t("submit")}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
