import type { Lang } from "@/i18n/config";
import { projectsEn, servicesEn, textEn } from "@/i18n/content";
import { getProfile, getSettings, type Project, type Service } from "./api";

type Row = Record<string, unknown>;
const s = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export type TimelineItem = { year: string; title: string; text: string };
export type EducationItem = { year: string; title: string; place: string };

export type LocalProfile = {
  name: string;
  altName: string; // the name in the other script (Bangla name on the English page and vice versa)
  role: string;
  company: string;
  companyUrl: string;
  location: string;
  photoUrl: string;
  headline: string;
  bio: string[];
  skills: string[];
  timeline: TimelineItem[];
  education: EducationItem[];
  socials: { label: string; href: string }[];
  personalEmail: string;
  personalPhone: string;
};

const en = (bn: string, adminEn?: unknown) => s(adminEn) || textEn[bn.trim()] || bn;

/** Founder profile in the requested language. English = admin "…En" fields → built-in translations → original text. */
export async function getLocalizedProfile(lang: Lang): Promise<LocalProfile> {
  const [p, settings] = await Promise.all([getProfile(), getSettings()]);
  const raw = (settings.founderProfile ?? {}) as Row;
  const rawTimeline = (Array.isArray(raw.timeline) ? raw.timeline : []) as Row[];
  const rawEducation = (Array.isArray(raw.education) ? raw.education : []) as Row[];
  const isEn = lang === "en";

  const bioEn = Array.isArray(raw.bioEn) && raw.bioEn.length ? (raw.bioEn as string[]) : null;

  return {
    name: p.name,
    altName: p.nameBn || p.name,
    role: p.role,
    company: p.company,
    companyUrl: p.companyUrl,
    location: isEn ? en(p.location, raw.locationEn) : p.location,
    photoUrl: p.photoUrl,
    headline: isEn ? en(p.headline, raw.headlineEn) : p.headline,
    bio: isEn ? bioEn ?? p.bio.map((para) => en(para)) : p.bio,
    skills: [...p.skills],
    timeline: p.timeline.map((t, i) => ({
      year: t.year,
      title: isEn ? en(t.title, rawTimeline[i]?.titleEn) : t.title,
      text: isEn ? en(t.text, rawTimeline[i]?.textEn) : t.text,
    })),
    education: p.education.map((e, i) => ({
      year: e.year,
      title: isEn ? en(e.title, rawEducation[i]?.titleEn) : e.title,
      place: isEn ? en(e.place, rawEducation[i]?.placeEn) : e.place,
    })),
    socials: [...p.socials],
    personalEmail: p.personalEmail,
    personalPhone: p.personalPhone,
  };
}

export function localizeProject(p: Project, lang: Lang): Project {
  if (lang !== "en") return p;
  const tr = projectsEn[p.slug];
  if (!tr) return p;
  return { ...p, title: tr.title ?? p.title, short_description: tr.short ?? p.short_description };
}

export function localizeService(sv: Service, lang: Lang): Service {
  if (lang !== "en") return sv;
  return { ...sv, short_desc: servicesEn[sv.slug] ?? sv.short_desc };
}
