import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getArticle, getArticles, getProfile } from "@/lib/api";
import { profile } from "@/config/profile";

export const revalidate = 60;
export const dynamicParams = true;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle((await params).slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    keywords: article.tags,
    openGraph: {
      type: "article",
      publishedTime: article.published_at,
      images: article.cover_url ? [article.cover_url] : [],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const article = await getArticle((await params).slug);
  const author = (await getProfile()).name;
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link href="/blog" className="text-sm text-muted hover:text-ink">
        ← সব লেখা
      </Link>
      <header className="mt-6">
        <h1 className="text-3xl font-bold leading-snug tracking-tight sm:text-4xl">{article.title}</h1>
        <p className="mt-4 text-sm text-muted">
          {author} · {formatDate(article.published_at)}
        </p>
      </header>
      {article.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={article.cover_url} alt={article.title} className="mt-8 w-full rounded-2xl border border-line" />
      )}
      <div className="prose-ns mt-10">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{article.body}</ReactMarkdown>
      </div>
      {article.tags.length > 0 && (
        <div className="mt-12 flex flex-wrap gap-2 border-t border-line pt-6">
          {article.tags.slice(0, 12).map((t) => (
            <span key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted">
              #{t}
            </span>
          ))}
        </div>
      )}
      <a
        href={`${profile.companyUrl}/blog`}
        target="_blank"
        rel="noopener"
        className="mt-8 inline-block text-sm font-medium text-brand hover:underline"
      >
        ninestarbd.com-এ আরও পড়ুন →
      </a>
    </article>
  );
}
