import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjects } from "@/lib/api";
import { localizeProject } from "@/lib/localize";
import { isLang } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { Container, EmptyState, Eyebrow, ProjectCard } from "@/components/Cards";

export const revalidate = 60;
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return {
    title: d.work.eyebrow,
    description: d.work.title,
    alternates: { canonical: lang === "en" ? "/projects" : "/bn/projects", languages: { en: "/projects", bn: "/bn/projects" } },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  const projects = (await getProjects()).map((p) => localizeProject(p, lang));
  const categories = [...new Set(projects.map((p) => p.category))];

  return (
    <Container className="py-16 sm:py-24">
      <div className="mb-14 max-w-2xl">
        <Eyebrow>{d.work.eyebrow}</Eyebrow>
        <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-sand text-balance sm:text-5xl">{d.work.title}</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">{d.work.subtitle}</p>
      </div>
      {projects.length === 0 && <EmptyState text={d.work.empty} />}
      {categories.map((cat) => {
        const items = projects.filter((p) => p.category === cat);
        return (
          <section key={cat} className="mb-16 last:mb-0">
            <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-3">
              <h2 className="text-lg font-semibold tracking-tight">{cat}</h2>
              <span className="text-sm tabular-nums text-muted">{String(items.length).padStart(2, "0")}</span>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p, i) => (
                <ProjectCard key={p.id} project={p} lang={lang} labels={d.work} priority={i < 3} />
              ))}
            </div>
          </section>
        );
      })}
    </Container>
  );
}
