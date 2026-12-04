import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTaka, getProject, getProjects } from "@/lib/api";
import { localizeProject } from "@/lib/localize";
import { href, isLang, locales } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { isBangla } from "@/i18n/content";
import { profile } from "@/config/profile";
import { ButtonLink, Chip, Container } from "@/components/Cards";
import { Icon } from "@/components/Icon";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const raw = await getProject(slug);
  if (!raw) return {};
  const p = localizeProject(raw, lang);
  return {
    title: p.title,
    description: p.short_description,
    alternates: { canonical: lang === "en" ? `/projects/${slug}` : `/bn/projects/${slug}`, languages: { en: `/projects/${slug}`, bn: `/bn/projects/${slug}` } },
    openGraph: { images: p.thumbnail_url ? [p.thumbnail_url] : [] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const raw = await getProject(slug);
  if (!raw) notFound();
  const project = localizeProject(raw, lang);
  const d = t(lang);
  const bn = (s: string) => (isBangla(s) ? "bn-text" : "");

  const primary = [
    project.website_url && { href: project.website_url, label: d.work.live, icon: "globe" as const },
    project.play_store_url && { href: project.play_store_url, label: d.work.play, icon: "smartphone" as const },
  ].filter(Boolean) as { href: string; label: string; icon: "globe" | "smartphone" }[];
  const secondary = [
    project.admin_demo_url && { href: project.admin_demo_url, label: d.work.admin, icon: "shield" as const },
    project.video_url && { href: project.video_url, label: d.work.video, icon: "play" as const },
  ].filter(Boolean) as { href: string; label: string; icon: "shield" | "play" }[];

  return (
    <article>
      <div className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="earth-block pointer-events-none absolute -right-24 top-0 hidden h-full w-[38%] -skew-x-[14deg] opacity-70 lg:block" />
        <Container className="relative pb-12 pt-10 sm:pt-14">
          <Link href={href(lang, "/projects")} className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink">
            <Icon name="arrowLeft" className="h-4 w-4" />
            {d.project.back}
          </Link>
          <div className="mt-8 max-w-3xl">
            <Chip>{project.category}</Chip>
            <h1 className="font-display mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-sand sm:text-5xl">{project.title}</h1>
            <p className={`mt-5 text-lg leading-relaxed text-muted sm:text-xl ${bn(project.short_description)}`}>{project.short_description}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {primary.map((l, i) => (
              <ButtonLink key={l.href} href={l.href} external variant={i === 0 ? "primary" : "secondary"}>
                {l.label}
              </ButtonLink>
            ))}
            {secondary.map((l) => (
              <ButtonLink key={l.href} href={l.href} external variant="secondary" icon={l.icon}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        </Container>
      </div>

      {project.thumbnail_url && (
        <Container className="pt-12">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-card-lg">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.thumbnail_url} alt={project.title} className="max-h-[640px] w-full rounded-[18px] bg-surface-2 object-contain" />
          </div>
        </Container>
      )}

      <Container className="grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.project.overview}</h2>
          <div className={`mt-4 whitespace-pre-line text-base leading-[1.85] text-ink-2 ${bn(project.description)}`}>{project.description}</div>
          {project.features.length > 0 && (
            <>
              <h2 className="mt-14 text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.project.features}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className={`flex gap-3 rounded-xl border border-line bg-surface p-3.5 text-sm leading-relaxed text-ink-2 ${bn(f)}`}>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {project.tech_stack.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <h3 className="text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.project.stack}</h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech_stack.map((tch) => (
                  <Chip key={tch}>{tch}</Chip>
                ))}
              </div>
            </div>
          )}
          {project.sale_mode === "paid" && project.sale_price && (
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <h3 className="font-semibold tracking-tight">{d.project.buyTitle}</h3>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-semibold tracking-tight">{formatTaka(project.sale_price)}</span>
                {project.regular_price && project.regular_price > project.sale_price && (
                  <span className="text-sm text-muted line-through">{formatTaka(project.regular_price)}</span>
                )}
              </p>
              <a
                href={`${profile.companyUrl}/projects`}
                target="_blank"
                rel="noopener"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 btn-peach rounded-full px-5 py-2.5 text-sm font-semibold transition"
              >
                {d.project.buy}
                <Icon name="arrowUpRight" className="h-4 w-4" />
              </a>
            </div>
          )}
          <a
            href={`${profile.companyUrl}/projects`}
            target="_blank"
            rel="noopener"
            className="flex items-center justify-between rounded-2xl border border-line p-5 text-sm transition hover:border-ink"
          >
            {d.project.viewOn}
            <Icon name="arrowUpRight" className="h-4 w-4 text-muted" />
          </a>
        </aside>
      </Container>
    </article>
  );
}
