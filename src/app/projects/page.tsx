import type { Metadata } from "next";
import { getProjects } from "@/lib/api";
import { EmptyState, ProjectCard, SectionHeading } from "@/components/Cards";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "প্রজেক্ট",
  description: "Nine Star Technologies-এর তৈরি ওয়েবসাইট, অ্যাপ ও সফটওয়্যার।",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  const categories = [...new Set(projects.map((p) => p.category))];

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <SectionHeading eyebrow="Projects" title="সব প্রজেক্ট" />
      {projects.length === 0 && <EmptyState text="এখনো কোনো প্রজেক্ট প্রকাশ করা হয়নি।" />}
      {categories.map((cat) => (
        <section key={cat} className="mb-14">
          <h2 className="mb-5 text-lg font-semibold text-muted">
            {cat} <span className="text-sm font-normal">({projects.filter((p) => p.category === cat).length})</span>
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.category === cat)
              .map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
