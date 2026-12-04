"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { href, switchPath, type Lang } from "@/i18n/config";
import { Icon } from "./Icon";

type Labels = { work: string; about: string; services: string; writing: string; contact: string; cta: string };

export function Nav({ lang, name, initials, labels }: { lang: Lang; name: string; initials: string; labels: Labels }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const links = [
    { href: href(lang, "/projects"), label: labels.work },
    { href: href(lang, "/#about"), label: labels.about },
    { href: href(lang, "/#services"), label: labels.services },
    { href: href(lang, "/blog"), label: labels.writing },
  ];

  const LangSwitch = ({ className = "" }: { className?: string }) => (
    <div className={`inline-flex items-center rounded-full bg-white/5 p-0.5 text-xs font-medium ring-1 ring-white/10 ${className}`}>
      {(["en", "bn"] as const).map((l) => (
        <Link
          key={l}
          href={switchPath(pathname, l)}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 transition ${l === lang ? "bg-accent text-accent-ink" : "text-muted hover:text-ink"}`}
        >
          {l === "en" ? "EN" : "বাংলা"}
        </Link>
      ))}
    </div>
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-[background,border-color,box-shadow] duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={href(lang, "/")} className="group flex items-center gap-2.5" aria-label={name}>
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-sand text-[11px] font-bold tracking-wide text-brown-2">
            {initials}
            <span className="absolute -right-1 -top-1 text-[10px] text-gold" aria-hidden>
              ✦
            </span>
          </span>
          <span className="text-sm font-semibold tracking-tight">{name}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-1.5 text-sm text-muted transition hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LangSwitch />
          <Link
            href={href(lang, "/#contact")}
            className="inline-flex items-center gap-1.5 btn-peach rounded-full px-4 py-2 text-sm font-semibold transition"
          >
            {labels.cta}
            <Icon name="arrowUpRight" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menu"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 ring-1 ring-white/10 md:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 py-3" aria-label="Mobile">
            {[...links, { href: href(lang, "/#contact"), label: labels.contact }].map((l) => (
              <Link key={l.href} href={l.href} className="flex items-center justify-between border-b border-line py-3.5 text-base">
                {l.label}
                <Icon name="arrowRight" className="h-4 w-4 text-muted" />
              </Link>
            ))}
            <LangSwitch className="mt-4 self-start" />
          </nav>
        </div>
      )}
    </header>
  );
}
