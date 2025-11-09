"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLang } from "./LanguageProvider";

const NAV_LINKS = [
  { href: "/", key: "nav_home" },
  { href: "/about", key: "nav_about" },
  { href: "/services", key: "nav_services" },
  { href: "/contact", key: "nav_contact" },
];

const SERVICES_MENU = [
  { href: "/services#wiring", key: "nav_services_wiring" },
  { href: "/services#repair", key: "nav_services_repair" },
  { href: "/services#installation", key: "nav_services_installation" },
  { href: "/services#maintenance", key: "nav_services_maintenance" },
];

export default function Header() {
  const { language, toggleLanguage, t } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white">?</span>
            <span className="text-zinc-900">Dwarka Electric</span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={`text-sm transition-colors hover:text-primary ${
                  pathname === item.href ? "text-primary" : "text-zinc-700"
                }`}
              >
                {item.key === "nav_services" ? (
                  <div className="relative" ref={dropdownRef}>
                    <button
                      onClick={() => setOpen((v) => !v)}
                      className="flex items-center gap-1"
                    >
                      <span>{t(item.key)}</span>
                      <span>?</span>
                    </button>
                    {open && (
                      <div className="absolute left-0 mt-2 w-56 overflow-hidden rounded-md border border-black/5 bg-white shadow-lg">
                        {SERVICES_MENU.map((s) => (
                          <Link
                            key={s.key}
                            href={s.href}
                            className="block px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                            onClick={() => setOpen(false)}
                          >
                            {t(s.key)}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <span>{t(item.key)}</span>
                )}
              </Link>
            ))}

            <button
              onClick={toggleLanguage}
              aria-label="Toggle language"
              className="inline-flex items-center gap-2 rounded-md border border-black/10 bg-white px-3 py-1.5 text-sm text-zinc-700 shadow-sm transition hover:bg-zinc-50"
            >
              <span>{language === "en" ? "???? EN" : "???? HI"}</span>
            </button>

            <Link
              href="/contact#booking"
              className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110"
            >
              {t("book_service")}
            </Link>
          </nav>

          <div className="md:hidden">
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-black/10"
              aria-label="Menu"
            >
              ?
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="md:hidden">
            <div className="space-y-1 pb-4">
              {NAV_LINKS.map((item) => (
                <div key={item.key} className="px-2">
                  {item.key === "nav_services" ? (
                    <details className="group rounded-md border border-black/5 bg-white">
                      <summary className="cursor-pointer list-none px-3 py-2 text-sm text-zinc-700">
                        {t(item.key)}
                      </summary>
                      <div className="border-t border-black/5">
                        {SERVICES_MENU.map((s) => (
                          <Link key={s.key} href={s.href} className="block px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50">
                            {t(s.key)}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link href={item.href} className="block rounded-md px-3 py-2 text-sm hover:bg-zinc-50">
                      {t(item.key)}
                    </Link>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-2 px-2">
                <button
                  onClick={toggleLanguage}
                  className="flex-1 rounded-md border border-black/10 bg-white px-3 py-2 text-sm"
                >
                  {language === "en" ? "???? English" : "???? ?????"}
                </button>
                <Link href="/contact#booking" className="flex-1 rounded-md bg-accent px-3 py-2 text-center text-sm font-semibold text-white">
                  {t("book_service")}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
