"use client";
import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export default function ContactPage() {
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
    <main className="container-tight py-10">
      <h1 className="mb-2 text-3xl font-semibold">{t("contact_page_title")}</h1>
      <div className="mb-6 text-zinc-700">
        <div>?? Pocket 1, DDA SFA Flat, Dwarka Sector 05, Delhi - 110075</div>
        <div>?? <Link href="tel:+919876543210" className="text-primary">+91 98765 43210</Link></div>
        <div>?? Mon-Sat 10 AM - 8 PM ? Sunday Closed</div>
        <div>? 4.8 (53 {t("rating_label")})</div>
      </div>

      <section id="booking" className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
        <h2 className="mb-2 text-xl font-semibold">{t("contact_title")}</h2>
        <p className="mb-4 text-sm text-zinc-600">{t("contact_desc")}</p>
        {status === "success" && (
          <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-green-700">
            {t("thank_you")}
          </div>
        )}
        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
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
      </section>
    </main>
  );
}
