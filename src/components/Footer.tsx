import Link from "next/link";
import { href, type Lang } from "@/i18n/config";
import { t } from "@/i18n/dict";
import type { LocalProfile } from "@/lib/localize";
import { Container } from "./Cards";
import { Icon, socialIcon } from "./Icon";

export function Footer({ lang, profile }: { lang: Lang; profile: LocalProfile }) {
  const d = t(lang);
  const nav = [
    { href: href(lang, "/projects"), label: d.nav.work },
    { href: href(lang, "/#about"), label: d.nav.about },
    { href: href(lang, "/#services"), label: d.nav.services },
    { href: href(lang, "/blog"), label: d.nav.writing },
    { href: href(lang, "/#contact"), label: d.nav.contact },
  ];
  return (
    <footer className="border-t border-line bg-bg-2/80">
      <Container className="grid gap-10 py-14 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight text-sand">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.role},{" "}
            <a href={profile.companyUrl} target="_blank" rel="noopener" className="text-ink underline-offset-4 hover:underline">
              {profile.company}
            </a>
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-muted">
            <Icon name="pin" className="h-4 w-4" />
            {profile.location}
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">{d.footer.navigate}</p>
          <ul className="space-y-2.5 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-ink-2 transition hover:text-accent">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-muted">{d.footer.connect}</p>
          <ul className="space-y-2.5 text-sm">
            {profile.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener me" className="inline-flex items-center gap-2 text-ink-2 transition hover:text-accent">
                  <Icon name={socialIcon(s.label)} className="h-4 w-4" />
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.companyUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-ink-2 transition hover:text-accent">
                <Icon name="globe" className="h-4 w-4" />
                ninestarbd.com
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {profile.name}. {d.footer.rights}
          </p>
          <p>
            {d.footer.synced}{" "}
            <a href={profile.companyUrl} target="_blank" rel="noopener" className="text-ink hover:underline">
              ninestarbd.com
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
