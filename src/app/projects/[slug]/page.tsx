import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatTaka, getProject, getProjects } from "@/lib/api";
import { profile } from "@/config/profile";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.short_description,
    openGraph: { images: project.thumbnail_url ? [project.thumbnail_url] : [] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  const links = [
    project.website_url && { href: project.website_url, label: "লাইভ ডেমো", primary: true },
    project.play_store_url && { href: project.play_store_url, label: "Google Play", primary: true },
    project.admin_demo_url && { href: project.admin_demo_url, label: "অ্যাডমিন ডেমো" },
    project.video_url && { href: project.video_url, label: "ভিডিও দেখুন" },
    { href: `${profile.companyUrl}/projects`, label: "ninestarbd.com-এ দেখুন" },
  ].filter(Boolean) as { href: string; label: string; primary?: boolean }[];

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link href="/projects" className="text-sm text-muted hover:text-ink">
        ← সব প্রজেক্ট
      </Link>
      <header className="mt-6">
        <span className="rounded-full bg-gold-soft px-2.5 py-0.5 text-xs font-medium text-gold">{project.category}</span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">{project.short_description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener"
              className={
                l.primary
                  ? "rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-ink hover:opacity-90"
                  : "rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold hover:border-ink"
              }
            >
              {l.label}
            </a>
          ))}
        </div>
      </header>

      {project.thumbnail_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.thumbnail_url}
          alt={project.title}
          className="mt-10 max-h-[560px] w-full rounded-2xl border border-line bg-surface-2 object-contain"
        />
      )}

      <div className="mt-12 grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="mb-3 text-xl font-semibold">বিস্তারিত</h2>
          <div className="space-y-4 whitespace-pre-line leading-relaxed text-muted">{project.description}</div>
          {project.features.length > 0 && (
            <>
              <h2 className="mb-3 mt-10 text-xl font-semibold">যা যা আছে</h2>
              <ul className="space-y-2">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-2 text-muted">
                    <span className="text-gold">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <aside className="space-y-6">
          {project.tech_stack.length > 0 && (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="mb-3 text-sm font-semibold">টেকনোলজি</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.tech_stack.map((t) => (
                  <span key={t} className="rounded-md border border-line px-2 py-0.5 text-xs text-muted">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
          {project.sale_mode === "paid" && project.sale_price && (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h3 className="mb-2 text-sm font-semibold">এই প্রজেক্টটা কিনতে চান?</h3>
              <p className="text-2xl font-bold text-brand">
                {formatTaka(project.sale_price)}{" "}
                {project.regular_price && project.regular_price > project.sale_price && (
                  <span className="text-base font-normal text-muted line-through">
                    {formatTaka(project.regular_price)}
                  </span>
                )}
              </p>
              <a
                href={`${profile.companyUrl}/projects`}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-block text-sm font-medium text-brand hover:underline"
              >
                ninestarbd.com থেকে কিনুন →
              </a>
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
