import Link from "next/link";
import type { ArticleSummary, Project, Service } from "@/lib/api";
import { formatDate } from "@/lib/api";
import { href, type Lang } from "@/i18n/config";
import { isBangla } from "@/i18n/content";
import { Icon, type IconName } from "./Icon";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-muted">
      <span className="h-px w-6 bg-line-strong" aria-hidden />
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-balance sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink transition hover:text-accent"
        >
          {action.label}
          <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface px-2.5 py-0.5 text-[11px] font-medium text-muted">
      {children}
    </span>
  );
}

export function ButtonLink({
  href: to,
  children,
  variant = "primary",
  external,
  icon,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  icon?: IconName;
}) {
  const cls = {
    primary: "bg-ink text-bg hover:opacity-85 shadow-card",
    secondary: "border border-line-strong bg-surface text-ink hover:border-ink",
    ghost: "text-ink hover:bg-surface-2",
  }[variant];
  const content = (
    <>
      {children}
      <Icon name={icon ?? (external ? "arrowUpRight" : "arrowRight")} className="h-4 w-4" />
    </>
  );
  const className = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${cls}`;
  return external ? (
    <a href={to} target="_blank" rel="noopener" className={className}>
      {content}
    </a>
  ) : (
    <Link href={to} className={className}>
      {content}
    </Link>
  );
}

const categoryIcon = (c: string): IconName => (/app|android|ios|mobile/i.test(c) ? "smartphone" : "globe");

export function ProjectCard({ project, lang, labels, priority }: { project: Project; lang: Lang; labels: { details: string }; priority?: boolean }) {
  return (
    <Link
      href={href(lang, `/projects/${project.slug}`)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
        {project.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail_url}
            alt={project.title}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            <Icon name={categoryIcon(project.category)} className="h-10 w-10" />
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          <Icon name={categoryIcon(project.category)} className="h-3 w-3" />
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition group-hover:border-ink group-hover:bg-ink group-hover:text-bg">
            <Icon name="arrowUpRight" className="h-4 w-4" />
          </span>
        </div>
        <p className={`mt-2 line-clamp-2 text-sm leading-relaxed text-muted ${isBangla(project.short_description) ? "bn-text" : ""}`}>
          {project.short_description}
        </p>
        {project.tech_stack.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
            {project.tech_stack.slice(0, 4).map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
            {project.tech_stack.length > 4 && <Chip>+{project.tech_stack.length - 4}</Chip>}
          </div>
        )}
        <span className="sr-only">{labels.details}</span>
      </div>
    </Link>
  );
}

export function ArticleCard({ article, lang, banglaLabel }: { article: ArticleSummary; lang: Lang; banglaLabel: string }) {
  const bn = isBangla(article.title);
  return (
    <Link
      href={href(lang, `/blog/${article.slug}`)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-lg"
    >
      {article.cover_url && (
        <div className="aspect-[16/9] overflow-hidden border-b border-line bg-surface-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover_url}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-muted">
          <time dateTime={article.published_at}>{formatDate(article.published_at, lang)}</time>
          {bn && lang === "en" && (
            <>
              <span aria-hidden>·</span>
              <span className="rounded-full bg-accent-soft px-2 py-0.5 font-medium text-accent">{banglaLabel}</span>
            </>
          )}
        </div>
        <h3 className={`line-clamp-2 font-semibold leading-snug tracking-tight transition group-hover:text-accent ${bn ? "bn-text text-[1.05rem]" : ""}`}>
          {article.title}
        </h3>
        <p className={`line-clamp-2 text-sm leading-relaxed text-muted ${bn ? "bn-text" : ""}`}>{article.excerpt}</p>
      </div>
    </Link>
  );
}

const serviceIcon = (category: string, slug: string): IconName => {
  const k = `${category} ${slug}`.toLowerCase();
  if (k.includes("video") || k.includes("youtube")) return "video";
  if (k.includes("seo") || k.includes("search")) return "search";
  if (k.includes("ads") || k.includes("ppc")) return "target";
  if (k.includes("commerce") || k.includes("shopify")) return "cart";
  if (k.includes("social") || k.includes("brand")) return "users";
  if (k.includes("app")) return "smartphone";
  if (k.includes("web") || k.includes("software")) return "code";
  return "sparkles";
};

export function ServiceCard({ service, fromLabel, url }: { service: Service; fromLabel: string; url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className="group flex flex-col rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-card-lg"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
          <Icon name={serviceIcon(service.category, service.slug)} className="h-5 w-5" />
        </span>
        <Icon name="arrowUpRight" className="h-4 w-4 text-muted transition group-hover:text-ink" />
      </div>
      <p className="mt-5 text-xs font-medium uppercase tracking-wider text-muted">{service.category}</p>
      <h3 className="mt-1 font-semibold tracking-tight">{service.title}</h3>
      <p className={`mt-2 line-clamp-3 text-sm leading-relaxed text-muted ${isBangla(service.short_desc) ? "bn-text" : ""}`}>
        {service.short_desc}
      </p>
      {service.starting_price && (
        <p className="mt-auto pt-5 text-sm">
          <span className="text-muted">{fromLabel} </span>
          <span className="font-semibold">{service.starting_price}</span>
        </p>
      )}
    </a>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <div className="rounded-2xl border border-dashed border-line-strong p-12 text-center text-sm text-muted">{text}</div>;
}
