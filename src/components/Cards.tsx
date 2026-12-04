import Link from "next/link";
import type { ArticleSummary, Project } from "@/lib/api";
import { formatDate } from "@/lib/api";

export function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      {action && (
        <Link href={action.href} className="text-sm font-medium text-brand hover:underline">
          {action.label} →
        </Link>
      )}
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="aspect-[16/10] overflow-hidden bg-surface-2">
        {project.thumbnail_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.thumbnail_url}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-gold">✦</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="w-fit rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-medium text-gold">
          {project.category}
        </span>
        <h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{project.short_description}</p>
        {project.tech_stack.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {project.tech_stack.slice(0, 4).map((t) => (
              <span key={t} className="rounded-md border border-line px-2 py-0.5 text-[11px] text-muted">
                {t}
              </span>
            ))}
            {project.tech_stack.length > 4 && (
              <span className="px-1 py-0.5 text-[11px] text-muted">+{project.tech_stack.length - 4}</span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

export function ArticleCard({ article }: { article: ArticleSummary }) {
  return (
    <Link
      href={`/blog/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      {article.cover_url && (
        <div className="aspect-[16/9] overflow-hidden bg-surface-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.cover_url}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <time className="text-xs text-muted">{formatDate(article.published_at)}</time>
        <h3 className="line-clamp-2 font-semibold leading-snug group-hover:text-brand">{article.title}</h3>
        <p className="line-clamp-3 text-sm leading-relaxed text-muted">{article.excerpt}</p>
      </div>
    </Link>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">{text}</div>
  );
}
