import type { Metadata } from "next";
import { getArticles } from "@/lib/api";
import { ArticleCard, EmptyState, SectionHeading } from "@/components/Cards";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "ব্লগ",
  description: "ওয়েবসাইট, অ্যাপ, ফ্রিল্যান্সিং ও ডিজিটাল মার্কেটিং নিয়ে লেখা।",
};

export default async function BlogPage() {
  const articles = await getArticles();
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Blog" title="সব লেখা" />
      {articles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      ) : (
        <EmptyState text="এখনো কোনো ব্লগ পোস্ট নেই।" />
      )}
    </div>
  );
}
