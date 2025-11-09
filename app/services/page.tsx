"use client";
import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";

export default function ServicesPage() {
  const { t } = useLang();
  return (
    <main className="container-tight py-10">
      <h1 className="mb-6 text-3xl font-semibold">{t("services_page_title")}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section id="wiring" className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold">{t("service_wiring")}</h2>
          <p className="text-zinc-700">New wiring, rewiring, MCB, sockets, lighting, and safe fitting.</p>
        </section>
        <section id="repair" className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold">{t("service_repair")}</h2>
          <p className="text-zinc-700">AC, fridge, washing machine, microwave, geyser ? quick diagnostics & repair.</p>
        </section>
        <section id="installation" className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold">{t("service_install")}</h2>
          <p className="text-zinc-700">Ceiling fans, lights, RO, chimney, appliances ? neat and secure installations.</p>
        </section>
        <section id="maintenance" className="rounded-xl border border-black/5 bg-white p-5 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold">{t("service_maintain")}</h2>
          <p className="text-zinc-700">Annual checks, preventive maintenance, and emergency support.</p>
        </section>
      </div>
      <div className="mt-6">
        <Link href="/contact#booking" className="btn-primary">{t("book_service")}</Link>
      </div>
    </main>
  );
}
