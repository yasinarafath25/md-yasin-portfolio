import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticles, getProjects, getServices, getSettings } from "@/lib/api";
import { getLocalizedProfile, localizeProject, localizeService } from "@/lib/localize";
import { href, isLang } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { isBangla } from "@/i18n/content";
import {
  ArticleCard,
  ButtonLink,
  Chip,
  Container,
  EmptyState,
  Eyebrow,
  ProjectCard,
  SectionHeader,
  ServiceCard,
} from "@/components/Cards";
import { Icon, socialIcon } from "@/components/Icon";

export const revalidate = 60;

const waLink = (num: string) => {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);

  const [rawProjects, articles, rawServices, settings, profile] = await Promise.all([
    getProjects(),
    getArticles(),
    getServices(),
    getSettings(),
    getLocalizedProfile(lang),
  ]);
  const projects = rawProjects.map((p) => localizeProject(p, lang));
  const services = rawServices.map((s) => localizeService(s, lang));
  const [featured, ...restProjects] = projects;

  const email = profile.personalEmail || settings.header_email;
  const phone = profile.personalPhone || settings.whatsapp_number;
  const stats = [{ value: String(projects.length), label: d.stats.projects }, ...settings.stats].slice(0, 4);
  const bnCls = (s: string) => (isBangla(s) ? "bn-text" : "");

  return (
    <>
      {/* ───────── Hero ───────── */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
        <div aria-hidden className="glow pointer-events-none absolute inset-0" />
        <Container className="relative grid items-center gap-14 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:gap-10 lg:pb-28 lg:pt-24">
          <div>
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-xs font-medium text-ink-2 shadow-card backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {d.hero.available}
            </p>
            <h1 className="fade-up fade-up-2 mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="fade-up fade-up-2 mt-3 text-sm text-muted">
              <span className="bn-text">{profile.altName}</span> · {profile.role},{" "}
              <a href={profile.companyUrl} target="_blank" rel="noopener" className="font-medium text-ink underline-offset-4 hover:underline">
                {profile.company}
              </a>
            </p>
            <p className={`fade-up fade-up-3 mt-7 max-w-xl text-xl leading-relaxed text-ink-2 text-pretty sm:text-2xl ${bnCls(profile.headline)}`}>
              {profile.headline}
            </p>
            <div className="fade-up fade-up-4 mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href={href(lang, "/projects")}>{d.hero.viewWork}</ButtonLink>
              <ButtonLink href={href(lang, "/#contact")} variant="secondary" icon="mail">
                {d.hero.contact}
              </ButtonLink>
              <div className="ml-1 flex items-center gap-1">
                {profile.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target="_blank"
                    rel="noopener me"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-muted transition hover:bg-surface-2 hover:text-ink"
                  >
                    <Icon name={socialIcon(s.label)} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="fade-up fade-up-3 relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface p-2 shadow-card-lg">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-surface-2">
                {profile.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photoUrl} alt={profile.name} className="h-full w-full object-cover" fetchPriority="high" />
                ) : (
                  <div className="flex h-full items-center justify-center text-7xl font-semibold text-muted">
                    {profile.name.slice(0, 1)}
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/45 p-3 text-white backdrop-blur-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.logo_url} alt="" className="h-9 w-9 rounded-lg bg-white object-contain p-1" />
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-wider text-white/70">{d.hero.founderOf}</p>
                    <p className="truncate text-sm font-semibold">{profile.company}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -left-4 top-8 hidden items-center gap-2 rounded-2xl border border-line bg-surface px-3.5 py-2.5 text-sm shadow-card-lg sm:flex">
              <Icon name="pin" className="h-4 w-4 text-accent" />
              <span className="text-muted">{d.hero.basedIn}</span>
              <span className={`font-medium ${bnCls(profile.location)}`}>{profile.location.split(",")[0]}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── Stats ───────── */}
      {stats.length > 0 && (
        <section className="border-y border-line bg-surface">
          <Container className="grid grid-cols-2 divide-line md:grid-cols-4 md:divide-x">
            {stats.map((s, i) => (
              <div key={s.label} className={`px-2 py-8 md:px-8 ${i % 2 === 1 ? "border-l border-line md:border-l-0" : ""} ${i > 1 ? "border-t border-line md:border-t-0" : ""}`}>
                <div className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</div>
                <div className="mt-1 text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </Container>
        </section>
      )}

      {/* ───────── Selected work ───────── */}
      <section id="work" className="scroll-mt-20 py-24 sm:py-32">
        <Container>
          <SectionHeader
            eyebrow={d.work.eyebrow}
            title={d.work.title}
            subtitle={d.work.subtitle}
            action={{ href: href(lang, "/projects"), label: d.work.all }}
          />
          {!featured ? (
            <EmptyState text={d.work.empty} />
          ) : (
            <div className="space-y-6">
              {/* Featured project */}
              <Link
                href={href(lang, `/projects/${featured.slug}`)}
                className="group grid overflow-hidden rounded-3xl border border-line bg-surface shadow-card transition duration-300 hover:border-line-strong hover:shadow-card-lg lg:grid-cols-[1.35fr_1fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 lg:aspect-auto lg:border-b-0 lg:border-r">
                  {featured.thumbnail_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.thumbnail_url}
                      alt={featured.title}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.02]"
                    />
                  )}
                </div>
                <div className="flex flex-col p-7 sm:p-10">
                  <Chip>{featured.category}</Chip>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{featured.title}</h3>
                  <p className={`mt-3 leading-relaxed text-muted ${bnCls(featured.short_description)}`}>{featured.short_description}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {featured.tech_stack.slice(0, 6).map((tch) => (
                      <Chip key={tch}>{tch}</Chip>
                    ))}
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-medium transition group-hover:text-accent">
                    {d.work.details}
                    <Icon name="arrowRight" className="h-4 w-4 transition group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
              {restProjects.length > 0 && (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {restProjects.slice(0, 6).map((p) => (
                    <ProjectCard key={p.id} project={p} lang={lang} labels={d.work} />
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </section>

      {/* ───────── Services ───────── */}
      {services.length > 0 && (
        <section id="services" className="scroll-mt-20 border-y border-line bg-surface-2/60 py-24 sm:py-32">
          <Container>
            <SectionHeader eyebrow={d.services.eyebrow} title={d.services.title} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <ServiceCard key={s.id} service={s} fromLabel={d.services.from} url={`${profile.companyUrl}/services/${s.slug}`} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ───────── About ───────── */}
      <section id="about" className="scroll-mt-20 py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow>{d.about.eyebrow}</Eyebrow>
            <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-balance sm:text-4xl">{d.about.title}</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {profile.bio.map((para) => (
                <p key={para} className={bnCls(para)}>
                  {para}
                </p>
              ))}
            </div>
            <p className={`mt-6 inline-flex items-center gap-2 text-sm text-ink-2 ${bnCls(profile.location)}`}>
              <Icon name="pin" className="h-4 w-4 text-accent" />
              {profile.location}
            </p>
          </div>

          <div className="space-y-12">
            <div>
              <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.about.skills}</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <span key={s} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm text-ink-2 shadow-card">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {profile.timeline.length > 0 && (
              <div>
                <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.about.journey}</h3>
                <ol className="relative space-y-1">
                  {profile.timeline.map((item, i) => (
                    <li key={i} className="relative grid grid-cols-[64px_1fr] gap-4 rounded-2xl p-4 transition hover:bg-surface sm:grid-cols-[80px_1fr]">
                      <span className="pt-0.5 text-sm font-medium tabular-nums text-muted">{item.year}</span>
                      <div>
                        <p className={`font-medium ${bnCls(item.title)}`}>{item.title}</p>
                        <p className={`mt-1 text-sm leading-relaxed text-muted ${bnCls(item.text)}`}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {profile.education.length > 0 && (
              <div>
                <h3 className="mb-5 text-sm font-medium uppercase tracking-[0.14em] text-muted">{d.about.education}</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {profile.education.map((e, i) => (
                    <div key={i} className="flex gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                        <Icon name="graduation" className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <p className={`text-sm font-medium leading-snug ${bnCls(e.title)}`}>{e.title}</p>
                        <p className={`mt-0.5 text-xs leading-relaxed text-muted ${bnCls(e.place)}`}>{e.place}</p>
                        {e.year && <p className="mt-1 text-xs tabular-nums text-muted">{e.year}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* ───────── Writing ───────── */}
      <section id="writing" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
        <Container>
          <SectionHeader
            eyebrow={d.writing.eyebrow}
            title={d.writing.title}
            action={articles.length > 3 ? { href: href(lang, "/blog"), label: d.writing.all } : undefined}
          />
          {articles.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map((a) => (
                <ArticleCard key={a.id} article={a} lang={lang} banglaLabel={d.writing.bangla} />
              ))}
            </div>
          ) : (
            <EmptyState text={d.writing.empty} />
          )}
        </Container>
      </section>

      {/* ───────── Contact ───────── */}
      <section id="contact" className="scroll-mt-20 pb-24 sm:pb-32">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0c0e13] px-6 py-14 text-white sm:px-14 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
              style={{ background: "var(--accent)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full opacity-20 blur-3xl"
              style={{ background: "var(--gold)" }}
            />
            <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] opacity-60">{d.contact.eyebrow}</p>
                <h2 className="text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">{d.contact.title}</h2>
                <p className="mt-5 max-w-lg leading-relaxed opacity-70">{d.contact.text}</p>
              </div>
              <div className="space-y-3">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-current/15 p-4 transition hover:bg-white/5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon name="mail" className="h-5 w-5 shrink-0 opacity-70" />
                      <span className="min-w-0">
                        <span className="block text-xs opacity-60">{d.contact.email}</span>
                        <span className="block truncate font-medium">{email}</span>
                      </span>
                    </span>
                    <Icon name="arrowUpRight" className="h-4 w-4 shrink-0 opacity-60 transition group-hover:opacity-100" />
                  </a>
                )}
                {phone && waLink(phone) && (
                  <a
                    href={waLink(phone)}
                    target="_blank"
                    rel="noopener"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-current/15 p-4 transition hover:bg-white/5"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <Icon name="whatsapp" className="h-5 w-5 shrink-0 opacity-70" />
                      <span className="min-w-0">
                        <span className="block text-xs opacity-60">{d.contact.whatsapp}</span>
                        <span className="block truncate font-medium">{phone}</span>
                      </span>
                    </span>
                    <Icon name="arrowUpRight" className="h-4 w-4 shrink-0 opacity-60 transition group-hover:opacity-100" />
                  </a>
                )}
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    ...profile.socials,
                    ...(settings.facebook_page_url ? [{ label: "Facebook", href: settings.facebook_page_url }] : []),
                    ...(settings.youtube_url ? [{ label: "YouTube", href: settings.youtube_url }] : []),
                  ].map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="inline-flex items-center gap-2 rounded-full border border-current/15 px-3.5 py-2 text-sm transition hover:bg-white/5"
                    >
                      <Icon name={socialIcon(s.label)} className="h-4 w-4" />
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
