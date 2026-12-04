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
  IconBadge,
  ProjectCard,
  SectionHeader,
  ServiceCard,
} from "@/components/Cards";
import { Icon, socialIcon, type IconName } from "@/components/Icon";
import { Leaf } from "@/components/Leaf";

export const revalidate = 60;

const waLink = (num: string) => {
  const digits = num.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};

const STAT_ICONS: IconName[] = ["layers", "graduation", "target", "users"];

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
        {/* earthy diagonal block + soft light, like the reference */}
        <div aria-hidden className="earth-block pointer-events-none absolute -right-24 top-0 hidden h-full w-[46%] -skew-x-[14deg] opacity-90 lg:block" />
        <div aria-hidden className="earth-block pointer-events-none absolute -bottom-24 -left-24 hidden h-56 w-[60%] -rotate-[8deg] rounded-[48px] opacity-60 lg:block" />

        <Container className="relative grid items-center gap-14 pb-24 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:pb-32 lg:pt-20">
          <div className="relative z-10">
            <p className="fade-up inline-flex items-center gap-2 rounded-full bg-white/8 px-3.5 py-1.5 text-xs font-medium text-ink-2 ring-1 ring-white/10 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#9fd38a] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#9fd38a]" />
              </span>
              {d.hero.available}
            </p>
            <h1 className="font-display fade-up fade-up-2 mt-7 text-5xl font-semibold leading-[1.02] tracking-[-0.02em] text-sand sm:text-6xl lg:text-[5.25rem]">
              {profile.name}
            </h1>
            <p className="fade-up fade-up-2 mt-4 text-sm text-muted">
              <span className="bn-text">{profile.altName}</span> · {profile.role},{" "}
              <a href={profile.companyUrl} target="_blank" rel="noopener" className="font-medium text-ink underline-offset-4 hover:underline">
                {profile.company}
              </a>
            </p>
            <p className={`fade-up fade-up-3 mt-7 max-w-xl text-lg leading-relaxed text-ink-2 text-pretty sm:text-xl ${bnCls(profile.headline)}`}>
              {profile.headline}
            </p>
            <div className="fade-up fade-up-4 mt-10 flex flex-wrap items-center gap-3">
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
                    className="flex h-11 w-11 items-center justify-center rounded-full text-ink-2 ring-1 ring-white/10 transition hover:bg-accent hover:text-accent-ink"
                  >
                    <Icon name={socialIcon(s.label)} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Photo framed by leaves */}
          <div className="fade-up fade-up-3 relative mx-auto w-full max-w-[420px] py-6 lg:max-w-none lg:py-0">
            <Leaf tone="deep" className="sway-slow absolute -left-4 -top-6 z-0 w-20 -rotate-[38deg] sm:-left-6 sm:-top-8 sm:w-36" />
            <Leaf tone="green" className="sway absolute -right-2 -top-8 z-0 w-24 rotate-[24deg] sm:-right-4 sm:-top-10 sm:w-40" />
            <Leaf tone="sage" className="sway-slow absolute -right-6 bottom-20 z-20 w-16 rotate-[62deg] sm:-right-8 sm:bottom-16 sm:w-28" />
            <Leaf tone="tan" className="sway absolute -bottom-6 -left-8 z-20 w-24 -rotate-[58deg] sm:-bottom-12 sm:-left-10 sm:w-44" />

            <div className="relative z-10 mx-auto w-[84%] overflow-hidden rounded-[36px] bg-gradient-to-b from-[#e9d2b2] to-[#c99d76] p-2.5 shadow-card-lg">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-brown-2">
                {profile.photoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={profile.photoUrl} alt={profile.name} className="h-full w-full object-cover" fetchPriority="high" />
                ) : (
                  <div className="flex h-full items-center justify-center font-display text-7xl text-sand">{profile.name.slice(0, 1)}</div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#1a120c]/80 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-2xl bg-[#1d140e]/55 p-3 text-white ring-1 ring-white/15 backdrop-blur-md">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={settings.logo_url} alt="" className="h-10 w-10 rounded-xl bg-white object-contain p-1" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-sand/80">{d.hero.founderOf}</p>
                    <p className="truncate text-sm font-semibold">{profile.company}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute left-0 top-10 z-30 hidden items-center gap-2 rounded-full bg-sand px-4 py-2 text-sm text-brown-2 shadow-card-lg sm:flex">
              <Icon name="pin" className="h-4 w-4" />
              <span className={`font-semibold ${bnCls(profile.location)}`}>{profile.location.split(",")[0]}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* ───────── Stats: green leaf panel ───────── */}
      {stats.length > 0 && (
        <section className="relative -mt-10 sm:-mt-14">
          <Container>
            <div className="leaf-panel relative overflow-hidden rounded-[36px] px-4 py-10 sm:px-8">
              <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]" preserveAspectRatio="none" viewBox="0 0 800 200">
                <path d="M0 200C120 80 200 40 300 0M200 200C320 80 400 40 520 0M420 200C540 80 620 40 760 0" stroke="#f6ecdc" strokeWidth="2" fill="none" />
              </svg>
              <div className="relative grid grid-cols-2 gap-y-10 md:grid-cols-4">
                {stats.map((s, i) => (
                  <div key={s.label} className={`flex flex-col items-center px-3 text-center ${i > 0 ? "md:border-l md:border-white/10" : ""}`}>
                    <IconBadge name={STAT_ICONS[i % STAT_ICONS.length]} tone="outline" />
                    <div className="font-display mt-4 text-3xl font-semibold tracking-tight text-sand sm:text-4xl">{s.value}</div>
                    <div className="mt-1 text-sm text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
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
              <Link
                href={href(lang, `/projects/${featured.slug}`)}
                className="group grid overflow-hidden rounded-[36px] bg-gradient-to-br from-brown to-brown-2 shadow-card-lg transition duration-300 hover:-translate-y-1 lg:grid-cols-[1.35fr_1fr]"
              >
                <div className="relative m-2.5 aspect-[16/10] overflow-hidden rounded-[28px] bg-brown-2 lg:aspect-auto">
                  {featured.thumbnail_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featured.thumbnail_url}
                      alt={featured.title}
                      className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="relative flex flex-col overflow-hidden p-7 sm:p-10">
                  <Leaf tone="tan" className="pointer-events-none absolute -bottom-16 -right-6 w-32 rotate-[40deg] opacity-40" />
                  <Chip tone="sand">{featured.category}</Chip>
                  <h3 className="font-display mt-5 text-3xl font-semibold tracking-tight text-sand sm:text-4xl">{featured.title}</h3>
                  <p className={`mt-3 leading-relaxed text-sand/75 ${bnCls(featured.short_description)}`}>{featured.short_description}</p>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {featured.tech_stack.slice(0, 6).map((tch) => (
                      <Chip key={tch}>{tch}</Chip>
                    ))}
                  </div>
                  <span className="btn-peach relative mt-auto inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold">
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

      {/* ───────── Services: colored tiles ───────── */}
      {services.length > 0 && (
        <section id="services" className="relative scroll-mt-20 overflow-hidden bg-bg-2/70 py-24 sm:py-32">
          <Leaf tone="deep" className="pointer-events-none absolute -left-10 top-10 w-40 -rotate-[30deg] opacity-50" />
          <Leaf tone="green" className="pointer-events-none absolute -right-8 bottom-6 w-36 rotate-[40deg] opacity-40" />
          <Container className="relative">
            <SectionHeader eyebrow={d.services.eyebrow} title={d.services.title} center />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <ServiceCard key={s.id} index={i} service={s} fromLabel={d.services.from} url={`${profile.companyUrl}/services/${s.slug}`} />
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
            <h2 className="font-display text-3xl font-semibold leading-[1.12] tracking-tight text-balance sm:text-[2.75rem]">{d.about.title}</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-2/85">
              {profile.bio.map((para) => (
                <p key={para} className={bnCls(para)}>
                  {para}
                </p>
              ))}
            </div>
            <p className={`mt-7 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-ink-2 ring-1 ring-white/10 ${bnCls(profile.location)}`}>
              <Icon name="pin" className="h-4 w-4 text-accent" />
              {profile.location}
            </p>
          </div>

          <div className="space-y-12">
            <div className="rounded-[28px] bg-surface p-6 shadow-card sm:p-8">
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{d.about.skills}</h3>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((s) => (
                  <span key={s} className="rounded-full bg-white/6 px-3.5 py-1.5 text-sm text-ink-2 ring-1 ring-white/10">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {profile.timeline.length > 0 && (
              <div>
                <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{d.about.journey}</h3>
                <ol className="relative space-y-4 border-l border-dashed border-line-strong pl-7">
                  {profile.timeline.map((item, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[37px] top-4 flex h-5 w-5 items-center justify-center rounded-full bg-sage ring-4 ring-bg">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </span>
                      <div className="rounded-2xl bg-surface/70 p-5 ring-1 ring-white/5 transition hover:bg-surface">
                        <span className="inline-block rounded-full bg-sand px-2.5 py-0.5 text-xs font-semibold tabular-nums text-brown-2">{item.year}</span>
                        <p className={`mt-2.5 font-semibold ${bnCls(item.title)}`}>{item.title}</p>
                        <p className={`mt-1 text-sm leading-relaxed text-muted ${bnCls(item.text)}`}>{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {profile.education.length > 0 && (
              <div>
                <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">{d.about.education}</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {profile.education.map((e, i) => (
                    <div
                      key={i}
                      className={`flex gap-4 rounded-[24px] p-5 shadow-card ${
                        i % 2 === 0 ? "bg-gradient-to-br from-tan to-[#a97b57] text-brown-2" : "bg-gradient-to-br from-brown to-brown-2 text-ink"
                      }`}
                    >
                      <IconBadge name="graduation" tone={i % 2 === 0 ? "cream" : "dark"} />
                      <div className="min-w-0">
                        <p className={`text-sm font-semibold leading-snug ${bnCls(e.title)}`}>{e.title}</p>
                        <p className={`mt-1 text-xs leading-relaxed opacity-80 ${bnCls(e.place)}`}>{e.place}</p>
                        {e.year && <p className="mt-1.5 text-xs font-semibold tabular-nums opacity-80">{e.year}</p>}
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
      <section id="writing" className="scroll-mt-20 pb-24 sm:pb-32">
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
          <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#7a4c35] via-brown to-brown-2 px-6 py-14 text-ink shadow-card-lg sm:px-14 sm:py-20">
            <Leaf tone="green" className="sway pointer-events-none absolute -right-6 -top-14 w-40 rotate-[28deg] sm:w-52" />
            <Leaf tone="sage" className="sway-slow pointer-events-none absolute -bottom-20 right-24 hidden w-36 rotate-[70deg] sm:block" />
            <Leaf tone="tan" className="pointer-events-none absolute -bottom-24 -left-10 w-44 -rotate-[50deg] opacity-70" />
            <div className="relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
              <div>
                <Eyebrow>{d.contact.eyebrow}</Eyebrow>
                <h2 className="font-display text-3xl font-semibold leading-[1.08] tracking-tight text-sand text-balance sm:text-5xl">{d.contact.title}</h2>
                <p className="mt-5 max-w-lg leading-relaxed text-sand/75">{d.contact.text}</p>
              </div>
              <div className="space-y-3">
                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-[#2a1a11]/45 p-4 ring-1 ring-white/10 backdrop-blur transition hover:bg-[#2a1a11]/65"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <IconBadge name="mail" tone="cream" />
                      <span className="min-w-0">
                        <span className="block text-xs text-sand/70">{d.contact.email}</span>
                        <span className="block truncate font-semibold">{email}</span>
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
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-[#2a1a11]/45 p-4 ring-1 ring-white/10 backdrop-blur transition hover:bg-[#2a1a11]/65"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <IconBadge name="whatsapp" tone="green" />
                      <span className="min-w-0">
                        <span className="block text-xs text-sand/70">{d.contact.whatsapp}</span>
                        <span className="block truncate font-semibold">{phone}</span>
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
                      className="inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-2 text-sm font-medium text-brown-2 transition hover:brightness-105"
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
