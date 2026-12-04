import { profile as fallbackProfile, type Profile } from "@/config/profile";

// Nine Star Technologies backend থেকে ডেটা আনার জায়গা।
// অ্যাডমিন প্যানেলে যা বদলানো হয়, এই API সেটাই ফেরত দেয় — তাই পোর্টফোলিও নিজে নিজে আপডেট থাকে।

export const API_BASE =
  process.env.NINESTAR_API_URL ??
  "https://ninestar-technology-backend.mdyasinarafath20.workers.dev/api/v1";

// কত সেকেন্ড পর পর নতুন ডেটা চেক করবে। /api/revalidate কল করলে সাথে সাথেও আপডেট হয়।
export const REVALIDATE_SECONDS = Number(process.env.REVALIDATE_SECONDS ?? 60);
export const CACHE_TAG = "ninestar";

export type Project = {
  id: string;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  description: string;
  thumbnail_url: string;
  video_url: string;
  play_store_url: string;
  website_url: string;
  admin_demo_url: string;
  tech_stack: string[];
  features: string[];
  sort_order: number;
  sale_mode: string;
  regular_price: number | null;
  sale_price: number | null;
  updated_at: string;
};

export type ArticleSummary = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  cover_url: string;
  tags: string[];
  author: string;
  published_at: string;
};

export type Article = ArticleSummary & { body: string };

export type Service = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  short_desc: string;
  starting_price: string;
  hero_image: string;
  sort_order: number;
};

export type SiteSettings = {
  site_name: string;
  logo_url: string;
  header_email: string;
  header_phone: string;
  whatsapp_number: string;
  facebook_page_url: string;
  youtube_url: string;
  linkedin_url: string;
  stats: { value: string; label: string }[];
  founderProfile: Partial<Profile> | null;
};

async function get<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API_BASE}/${path}`, {
      next: { revalidate: REVALIDATE_SECONDS, tags: [CACHE_TAG] },
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch (err) {
    console.error(`[ninestar-api] ${path} failed`, err);
    return null;
  }
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v));
const list = (v: unknown, sep: RegExp) =>
  str(v)
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
const num = (v: unknown) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};
const isPublished = (v: unknown) => v === undefined || v === 1 || v === "1" || v === true;

// API-র কাঁচা ডেটা থেকে শুধু দরকারি আর নিরাপদ ফিল্ড নেওয়া হয়।
// demo_email / demo_password ইচ্ছে করে বাদ দেওয়া হয়েছে।
function toProject(p: Record<string, unknown>): Project {
  return {
    id: str(p.id),
    title: str(p.title),
    slug: str(p.slug),
    category: str(p.category) || "Project",
    short_description: str(p.short_description),
    description: str(p.description),
    thumbnail_url: str(p.thumbnail_url),
    video_url: str(p.video_url),
    play_store_url: str(p.play_store_url),
    website_url: str(p.website_url),
    admin_demo_url: str(p.admin_demo_url),
    tech_stack: list(p.tech_stack, /[,·]/),
    features: list(p.features, /\r?\n/),
    sort_order: Number(p.sort_order ?? 0),
    sale_mode: str(p.sale_mode),
    regular_price: num(p.regular_price),
    sale_price: num(p.sale_price),
    updated_at: str(p.updated_at),
  };
}

function toArticle(a: Record<string, unknown>): Article {
  return {
    id: str(a.id),
    title: str(a.title),
    slug: str(a.slug),
    excerpt: str(a.excerpt),
    cover_url: str(a.cover_url),
    tags: list(a.tags, /,/),
    author: str(a.author),
    published_at: str(a.published_at),
    body: str(a.body),
  };
}

export async function getProjects(): Promise<Project[]> {
  const data = await get<{ projects?: Record<string, unknown>[] }>("projects");
  return (data?.projects ?? [])
    .filter((p) => isPublished(p.is_published))
    .map(toProject)
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getProject(slug: string): Promise<Project | null> {
  const data = await get<{ project?: Record<string, unknown> }>(
    `projects/${encodeURIComponent(slug)}`,
  );
  if (!data?.project || !isPublished(data.project.is_published)) return null;
  return toProject(data.project);
}

export async function getArticles(): Promise<ArticleSummary[]> {
  const data = await get<{ articles?: Record<string, unknown>[] }>("articles?summary=1");
  return (data?.articles ?? [])
    .filter((a) => isPublished(a.is_published))
    .map(toArticle)
    .sort((a, b) => b.published_at.localeCompare(a.published_at));
}

export async function getArticle(slug: string): Promise<Article | null> {
  const data = await get<{ article?: Record<string, unknown> }>(
    `articles/${encodeURIComponent(slug)}`,
  );
  if (!data?.article || !isPublished(data.article.is_published)) return null;
  return toArticle(data.article);
}

export async function getServices(): Promise<Service[]> {
  const data = await get<{ services?: Record<string, unknown>[] }>("services");
  return (data?.services ?? [])
    .filter((s) => isPublished(s.is_published))
    .map((s) => ({
      id: str(s.id),
      slug: str(s.slug),
      title: str(s.title),
      subtitle: str(s.subtitle),
      category: str(s.category),
      short_desc: str(s.short_desc),
      starting_price: str(s.starting_price),
      hero_image: str(s.hero_image),
      sort_order: Number(s.sort_order ?? 0),
    }))
    .sort((a, b) => a.sort_order - b.sort_order);
}

export async function getSettings(): Promise<SiteSettings> {
  const data = await get<{ settings?: Record<string, unknown> }>("settings");
  const s = data?.settings ?? {};
  const stats = [1, 2, 3, 4]
    .map((i) => ({
      value: str(s[`stat_${i}_value`]),
      // সাইটের লেবেলে থাকা অতিরিক্ত বন্ধনী পরিষ্কার করা
      label: str(s[`stat_${i}_label`]).replace(/[()]/g, "").trim(),
    }))
    .filter((x) => x.value && x.label);
  return {
    site_name: str(s.site_name) || "Nine Star Technologies",
    logo_url: str(s.logo_url) || "https://ninestarbd.com/brand/logo-512.png",
    header_email: str(s.header_email),
    header_phone: str(s.header_phone),
    whatsapp_number: str(s.whatsapp_number),
    facebook_page_url: str(s.facebook_page_url),
    youtube_url: str(s.youtube_url),
    linkedin_url: str(s.linkedin_url),
    stats,
    founderProfile: parseFounderProfile(s.founder_profile),
  };
}

// অ্যাডমিনের "Founder Profile" ট্যাব থেকে সেভ করা তথ্য (settings.founder_profile, JSON)।
function parseFounderProfile(raw: unknown): Partial<Profile> | null {
  if (typeof raw !== "string" || !raw.trim()) return null;
  try {
    const p = JSON.parse(raw);
    return p && typeof p === "object" && !Array.isArray(p) ? p : null;
  } catch {
    return null;
  }
}

const textOr = (v: unknown, fallback: string) => (typeof v === "string" && v.trim() ? v.trim() : fallback);
const arrOr = <T,>(v: unknown, fallback: T[]) => (Array.isArray(v) && v.length ? (v as T[]) : fallback);

/**
 * পোর্টফোলিওর প্রোফাইল: অ্যাডমিনে সেভ করা থাকলে সেটা, না থাকলে src/config/profile.ts।
 * ফিল্ড ধরে ধরে মেলানো হয়, তাই অ্যাডমিনে কোনো ঘর ফাঁকা থাকলে ফাইলের মানটা থাকে।
 * (ইমেইল/ফোন ফাঁকা থাকলে 9 Star-এর যোগাযোগ দেখায়, তাই সেগুলো ফাঁকাই থাকতে পারে।)
 */
export async function getProfile(): Promise<Profile> {
  const fp = (await getSettings()).founderProfile;
  if (!fp) return fallbackProfile;
  return {
    ...fallbackProfile,
    name: textOr(fp.name, fallbackProfile.name),
    nameBn: textOr(fp.nameBn, fallbackProfile.nameBn),
    role: textOr(fp.role, fallbackProfile.role),
    location: textOr(fp.location, fallbackProfile.location),
    photoUrl: textOr(fp.photoUrl, fallbackProfile.photoUrl),
    headline: textOr(fp.headline, fallbackProfile.headline),
    bio: arrOr(fp.bio, fallbackProfile.bio),
    skills: arrOr(fp.skills, fallbackProfile.skills),
    timeline: arrOr(fp.timeline, fallbackProfile.timeline),
    education: Array.isArray(fp.education) ? fp.education : fallbackProfile.education,
    socials: Array.isArray(fp.socials) ? fp.socials : fallbackProfile.socials,
    personalEmail: typeof fp.personalEmail === "string" ? fp.personalEmail.trim() : "",
    personalPhone: typeof fp.personalPhone === "string" ? fp.personalPhone.trim() : "",
  };
}

export function formatDate(iso: string, lang: "en" | "bn" = "en") {
  const d = new Date(iso.includes("T") ? iso : iso.replace(" ", "T") + "Z");
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function formatTaka(n: number | null) {
  return n == null ? "" : `৳${n.toLocaleString("en-US")}`;
}
