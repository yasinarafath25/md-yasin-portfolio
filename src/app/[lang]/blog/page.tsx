import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/api";
import { isLang } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { ArticleCard, Container, EmptyState, Eyebrow } from "@/components/Cards";

export const revalidate = 60;
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = t(lang);
  return {
    title: d.writing.eyebrow,
    description: d.writing.title,
    alternates: { canonical: lang === "en" ? "/blog" : "/bn/blog", languages: { en: "/blog", bn: "/bn/blog" } },
  };
}

export default async function BlogPage({ params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  const articles = await getArticles();
  return (
    <Container className="py-16 sm:py-24">
      <div className="mb-14 max-w-2xl">
        <Eyebrow>{d.writing.eyebrow}</Eyebrow>
        <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-sand text-balance sm:text-5xl">{d.writing.title}</h1>
      </div>
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} lang={lang} banglaLabel={d.writing.bangla} />
          ))}
        </div>
      ) : (
        <EmptyState text={d.writing.empty} />
      )}
    </Container>
  );
}
