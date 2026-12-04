import Link from "next/link";
import { getArticles, getProfile, getProjects, getServices, getSettings } from "@/lib/api";
import { ArticleCard, EmptyState, ProjectCard, SectionHeading } from "@/components/Cards";

export const revalidate = 60;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function waLink(num: string) {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

export default async function Home() {
  const [projects, articles, services, settings, profile] = await Promise.all([
    getProjects(),
    getArticles(),
    getServices(),
    getSettings(),
    getProfile(),
  ]);

  const email = profile.personalEmail || settings.header_email;
  const phone = profile.personalPhone || settings.whatsapp_number;
  const contacts = [
    email && { label: "ইমেইল", value: email, href: `mailto:${email}` },
    phone && { label: "WhatsApp", value: phone, href: waLink(phone) },
    ...profile.socials.map((s) => ({ label: s.label, value: s.href.replace(/^https?:\/\/(www\.)?/, ""), href: s.href })),
    settings.facebook_page_url && { label: "Facebook", value: "Nine Star Technologies", href: settings.facebook_page_url },
    settings.youtube_url && { label: "YouTube", value: "Nine Star Technologies", href: settings.youtube_url },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div>
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noopener"
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted hover:text-ink"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={settings.logo_url} alt="" className="h-4 w-4 object-contain" />
              {profile.role}, {settings.site_name}
            </a>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-2 text-lg text-muted">{profile.nameBn}</p>
            <p className="mt-6 max-w-xl text-xl leading-relaxed sm:text-2xl">{profile.headline}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-ink transition hover:opacity-90"
              >
                আমার কাজ দেখুন
              </Link>
              <Link
                href="/#contact"
                className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold transition hover:border-ink"
              >
                যোগাযোগ করুন
              </Link>
            </div>
            {profile.socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted">
                {profile.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener me" className="hover:text-ink">
                    {s.label} ↗
                  </a>
                ))}
              </div>
            )}
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="relative">
              <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border-2 border-gold" />
              {profile.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.photoUrl}
                  alt={profile.name}
                  className="relative h-72 w-60 rounded-[2rem] object-cover sm:h-80 sm:w-64"
                />
              ) : (
                <div className="relative flex h-72 w-60 items-center justify-center rounded-[2rem] bg-brand text-6xl font-bold text-brand-ink sm:h-80 sm:w-64">
                  {initials(profile.name)}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats (অ্যাডমিন সেটিংস থেকে) */}
      {settings.stats.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4">
            {[{ value: String(projects.length), label: "Published Projects" }, ...settings.stats]
              .slice(0, 4)
              .map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-bold text-brand">{s.value}</div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <SectionHeading eyebrow="About" title="আমার পরিচয়" />
            <div className="space-y-4 leading-relaxed text-muted">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">📍 {profile.location}</p>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="mb-4 font-semibold">স্কিল ও টেকনোলজি</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <span key={s} className="rounded-full border border-line bg-surface px-3 py-1 text-sm">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">যাত্রা</h3>
              <ol className="space-y-5 border-l-2 border-line pl-5">
                {profile.timeline.map((t) => (
                  <li key={t.year + t.title} className="relative">
                    <span aria-hidden className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gold" />
                    <div className="text-xs font-semibold text-gold">{t.year}</div>
                    <div className="font-medium">{t.title}</div>
                    <p className="text-sm text-muted">{t.text}</p>
                  </li>
                ))}
              </ol>
            </div>
            {profile.education.length > 0 && (
              <div>
                <h3 className="mb-4 font-semibold">শিক্ষা</h3>
                <ul className="space-y-3">
                  {profile.education.map((e) => (
                    <li key={e.title} className="flex gap-4 rounded-xl border border-line bg-surface p-4">
                      <span className="text-sm font-semibold text-gold">{e.year}</span>
                      <div>
                        <div className="font-medium">{e.title}</div>
                        <p className="text-sm text-muted">{e.place}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Projects (ninestarbd.com থেকে লাইভ) */}
      <section className="border-y border-line bg-surface-2/50">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Projects"
            title="আমার তৈরি অ্যাপ ও ওয়েবসাইট"
            action={projects.length > 3 ? { href: "/projects", label: "সব প্রজেক্ট" } : undefined}
          />
          {projects.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.slice(0, 6).map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          ) : (
            <EmptyState text="এখনো কোনো প্রজেক্ট প্রকাশ করা হয়নি।" />
          )}
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow="Services" title={`${settings.site_name}-এর সার্ভিস`} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <a
                key={s.id}
                href={`${profile.companyUrl}/services/${s.slug}`}
                target="_blank"
                rel="noopener"
                className="rounded-2xl border border-line bg-surface p-5 transition hover:border-brand"
              >
                <div className="text-xs font-medium text-gold">{s.category}</div>
                <h3 className="mt-1 font-semibold">{s.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{s.short_desc}</p>
                {s.starting_price && <p className="mt-3 text-sm font-medium">শুরু {s.starting_price}</p>}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Blog */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Blog"
            title="সাম্প্রতিক লেখা"
            action={articles.length > 3 ? { href: "/blog", label: "সব লেখা" } : undefined}
          />
          {articles.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          ) : (
            <EmptyState text="এখনো কোনো ব্লগ পোস্ট নেই।" />
          )}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 bg-brand text-brand-ink">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] opacity-80">Contact</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">একসাথে কিছু বানাই?</h2>
          <p className="mt-3 max-w-xl opacity-85">
            ওয়েবসাইট, অ্যাপ বা অটোমেশনের আইডিয়া থাকলে জানান। এক কার্যদিবসের মধ্যে উত্তর দেব।
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener"
                className="rounded-2xl border border-current/20 p-5 transition hover:bg-white/10"
              >
                <div className="text-xs opacity-75">{c.label}</div>
                <div className="mt-1 break-words font-semibold">{c.value}</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
