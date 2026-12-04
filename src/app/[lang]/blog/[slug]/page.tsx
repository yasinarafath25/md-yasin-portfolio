import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getArticle, getArticles } from "@/lib/api";
import { getLocalizedProfile } from "@/lib/localize";
import { href, isLang, locales } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { isBangla } from "@/i18n/content";
import { profile as staticProfile } from "@/config/profile";
import { Container } from "@/components/Cards";
import { Icon } from "@/components/Icon";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles();
  return locales.flatMap((lang) => articles.map((a) => ({ lang, slug: a.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const article = await getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    alternates: { canonical: lang === "en" ? `/blog/${slug}` : `/bn/blog/${slug}`, languages: { en: `/blog/${slug}`, bn: `/bn/blog/${slug}` } },
    openGraph: { type: "article", publishedTime: article.published_at, images: article.cover_url ? [article.cover_url] : [] },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const [article, profile] = await Promise.all([getArticle(slug), getLocalizedProfile(lang)]);
  if (!article) notFound();
  const d = t(lang);
  const bn = isBangla(article.title) || isBangla(article.body.slice(0, 400));

  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link href={href(lang, "/blog")} className="inline-flex items-center gap-1.5 text-sm text-muted transition hover:text-ink">
          <Icon name="arrowLeft" className="h-4 w-4" />
          {d.writing.back}
        </Link>
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <time dateTime={article.published_at}>{formatDate(article.published_at, lang)}</time>
            {bn && lang === "en" && (
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">{d.writing.bangla}</span>
            )}
          </div>
          <h1 className={`mt-4 text-3xl font-semibold leading-[1.25] tracking-tight sm:text-[2.6rem] ${bn ? "bn-text" : ""}`}>{article.title}</h1>
          <div className="mt-6 flex items-center gap-3 border-b border-line pb-8">
            {profile.photoUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.photoUrl} alt="" className="h-10 w-10 rounded-full border border-line object-cover" />
            )}
            <div className="text-sm">
              <p className="font-medium">{profile.name}</p>
              <p className="text-muted">
                {profile.role}, {profile.company}
              </p>
            </div>
          </div>
        </header>
      </Container>

      {article.cover_url && (
        <Container className="mt-10 max-w-4xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={article.cover_url} alt={article.title} className="w-full rounded-3xl border border-line shadow-card-lg" />
        </Container>
      )}

      <Container className="max-w-3xl">
        <div className={`prose-ns mt-12 ${bn ? "bn-text" : ""}`}>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
        </div>
        {article.tags.length > 0 && (
          <div className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8">
            {article.tags.slice(0, 12).map((tag) => (
              <span key={tag} className={`rounded-full border border-line px-3 py-1 text-xs text-muted ${isBangla(tag) ? "bn-text" : ""}`}>
                #{tag}
              </span>
            ))}
          </div>
        )}
        <a
          href={`${staticProfile.companyUrl}/blog`}
          target="_blank"
          rel="noopener"
          className="mt-10 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          {d.writing.readOn}
          <Icon name="arrowUpRight" className="h-4 w-4" />
        </a>
      </Container>
    </article>
  );
}
