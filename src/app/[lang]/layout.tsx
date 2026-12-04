import type { Metadata, Viewport } from "next";
import { Fraunces, Hind_Siliguri, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { isLang, locales, type Lang } from "@/i18n/config";
import { t } from "@/i18n/dict";
import { getLocalizedProfile } from "@/lib/localize";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["SOFT", "opsz"] });
const bangla = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

// Unknown languages are rejected with notFound() below. (Not `dynamicParams = false`:
// in Next 15 that breaks on-demand revalidation with "NoFallbackError".)
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#1c4234",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const p = await getLocalizedProfile(lang);
  const title = `${p.name} — ${p.role}, ${p.company}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: title, template: `%s · ${p.name}` },
    description: p.headline,
    alternates: {
      canonical: lang === "en" ? "/" : "/bn",
      languages: { en: "/", bn: "/bn", "x-default": "/" },
    },
    openGraph: {
      type: "profile",
      siteName: p.name,
      title,
      description: p.headline,
      locale: lang === "en" ? "en_US" : "bn_BD",
      images: p.photoUrl ? [p.photoUrl] : [],
    },
    twitter: { card: "summary_large_image", title, description: p.headline },
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default async function LangLayout({ children, params }: Props) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;
  const profile = await getLocalizedProfile(lang);
  const d = t(lang);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    alternateName: profile.altName,
    jobTitle: profile.role,
    image: profile.photoUrl || undefined,
    url: SITE_URL,
    worksFor: { "@type": "Organization", name: profile.company, url: profile.companyUrl },
    address: { "@type": "PostalAddress", addressLocality: "Karimganj, Kishoreganj", addressCountry: "BD" },
    sameAs: [...profile.socials.map((s) => s.href), profile.companyUrl],
    knowsAbout: profile.skills,
  };

  return (
    <html lang={lang}>
      <body className={`${inter.variable} ${display.variable} ${bangla.variable} flex min-h-screen flex-col`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <Nav lang={lang} name={profile.name} initials={initials(profile.name)} labels={d.nav} />
        <main className="flex-1">{children}</main>
        <Footer lang={lang} profile={profile} />
      </body>
    </html>
  );
}
