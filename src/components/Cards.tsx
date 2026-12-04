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
    <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" aria-hidden>
        <path d="M12 2C17 6 19 11 17 16c-1 3-3 5-5 6-2-1-4-3-5-6C5 11 7 6 12 2Z" fill="currentColor" opacity=".85" />
      </svg>
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
  center,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  action?: { href: string; label: string };
  center?: boolean;
}) {
  return (
    <div className={`mb-12 flex flex-wrap items-end gap-6 sm:mb-16 ${center ? "flex-col items-center text-center" : "justify-between"}`}>
      <div className={`max-w-2xl ${center ? "mx-auto" : ""}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-[2.75rem]">{title}</h2>
        {subtitle && <p className="mt-4 text-base leading-relaxed text-muted">{subtitle}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink transition hover:border-accent hover:text-accent"
        >
          {action.label}
          <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Chip({ children, tone = "line" }: { children: React.ReactNode; tone?: "line" | "sand" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
        tone === "sand" ? "bg-sand/90 text-brown-2" : "border border-line-strong text-ink-2"
      }`}
    >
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
    primary: "btn-peach",
    secondary: "border border-line-strong bg-white/5 text-ink hover:border-accent hover:text-accent",
    ghost: "text-ink hover:bg-white/5",
  }[variant];
  const content = (
    <>
      {children}
      <Icon name={icon ?? (external ? "arrowUpRight" : "arrowRight")} className="h-4 w-4" />
    </>
  );
  const className = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 ${cls}`;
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

/** Round icon badge like the reference tiles. */
export function IconBadge({ name, tone = "cream", size = "md" }: { name: IconName; tone?: "cream" | "dark" | "green" | "outline"; size?: "md" | "lg" }) {
  const t = {
    cream: "bg-ink text-brown-2",
    dark: "bg-[#2b2622] text-sand ring-1 ring-white/10",
    green: "bg-sage text-white",
    outline: "border-2 border-ink/70 text-ink",
  }[tone];
  const s = size === "lg" ? "h-16 w-16" : "h-12 w-12";
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full shadow-card ${t} ${s}`}>
      <Icon name={name} className={size === "lg" ? "h-7 w-7" : "h-5 w-5"} />
    </span>
  );
}

const categoryIcon = (c: string): IconName => (/app|android|ios|mobile/i.test(c) ? "smartphone" : "globe");

export function ProjectCard({ project, lang, labels, priority }: { project: Project; lang: Lang; labels: { details: string }; priority?: boolean }) {
  return (
    <Link
      href={href(lang, `/projects/${project.slug}`)}
      className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg"
    >
      <div className="relative m-2 mb-0 aspect-[16/10] overflow-hidden rounded-[22px] bg-bg-2">
        {project.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail_url}
            alt={project.title}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            <Icon name={categoryIcon(project.category)} className="h-10 w-10" />
          </div>
        )}
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-brown-2 shadow-card">
          <Icon name={categoryIcon(project.category)} className="h-3 w-3" />
          {project.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-ink transition group-hover:bg-accent group-hover:text-accent-ink">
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
      className="group flex flex-col overflow-hidden rounded-[28px] bg-gradient-to-b from-brown to-brown-2 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg"
    >
      {article.cover_url ? (
        <div className="m-2 mb-0 aspect-[16/9] overflow-hidden rounded-[22px] bg-brown-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover_url}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
        </div>
      ) : (
        <div className="m-2 mb-0 flex aspect-[16/9] items-center justify-center rounded-[22px] bg-gradient-to-br from-tan/40 to-brown-2">
          <Icon name="sparkles" className="h-10 w-10 text-sand/70" />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-2 text-xs text-sand/75">
          <time dateTime={article.published_at}>{formatDate(article.published_at, lang)}</time>
          {bn && lang === "en" && (
            <>
              <span aria-hidden>·</span>
              <span className="rounded-full bg-sand px-2 py-0.5 font-semibold text-brown-2">{banglaLabel}</span>
            </>
          )}
        </div>
        <h3 className={`line-clamp-2 font-semibold leading-snug text-ink transition group-hover:text-accent ${bn ? "bn-text text-[1.05rem]" : "font-display text-lg"}`}>
          {article.title}
        </h3>
        <p className={`line-clamp-2 text-sm leading-relaxed text-sand/70 ${bn ? "bn-text" : ""}`}>{article.excerpt}</p>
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

// Tile palette taken from the reference: sage, brown, tan, dark brown, sand
const TILES = [
  { box: "bg-gradient-to-br from-sage to-sage-2 text-white", sub: "text-white/80", badge: "cream" as const },
  { box: "bg-gradient-to-br from-brown to-brown-2 text-ink", sub: "text-sand/75", badge: "dark" as const },
  { box: "bg-gradient-to-br from-tan to-[#a97b57] text-brown-2", sub: "text-brown-2/80", badge: "cream" as const },
  { box: "bg-gradient-to-br from-brown-2 to-[#3b2318] text-ink", sub: "text-sand/70", badge: "dark" as const },
  { box: "bg-gradient-to-br from-sand to-[#dcc29f] text-brown-2", sub: "text-brown-2/75", badge: "green" as const },
  { box: "bg-gradient-to-br from-[#2f6650] to-surface text-ink", sub: "text-muted", badge: "cream" as const },
];

export function ServiceCard({ service, fromLabel, url, index }: { service: Service; fromLabel: string; url: string; index: number }) {
  const tile = TILES[index % TILES.length];
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener"
      className={`group relative flex flex-col items-center overflow-hidden rounded-[28px] p-7 text-center shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-card-lg ${tile.box}`}
    >
      <span aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-2xl" />
      <IconBadge name={serviceIcon(service.category, service.slug)} tone={tile.badge} size="lg" />
      <p className={`mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] ${tile.sub}`}>{service.category}</p>
      <h3 className="font-display mt-1.5 text-lg font-semibold leading-snug">{service.title}</h3>
      <p className={`mt-2 line-clamp-3 text-sm leading-relaxed ${tile.sub} ${isBangla(service.short_desc) ? "bn-text" : ""}`}>{service.short_desc}</p>
      {service.starting_price && (
        <p className="mt-auto pt-5 text-sm">
          <span className={tile.sub}>{fromLabel} </span>
          <span className="font-semibold">{service.starting_price}</span>
        </p>
      )}
    </a>
  );
}

export function EmptyState({ text }: { text: string }) {
  return <div className="rounded-[28px] border border-dashed border-line-strong p-12 text-center text-sm text-muted">{text}</div>;
}
