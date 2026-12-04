import Link from "next/link";
import { getProfile } from "@/lib/api";

const nav = [
  { href: "/#about", label: "পরিচয়" },
  { href: "/projects", label: "প্রজেক্ট" },
  { href: "/blog", label: "ব্লগ" },
  { href: "/#contact", label: "যোগাযোগ" },
];

export async function Header() {
  const profile = await getProfile();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span aria-hidden className="text-gold">✦</span>
          <span className="truncate">{profile.name}</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-1.5 text-muted transition hover:bg-surface-2 hover:text-ink max-sm:px-2"
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
