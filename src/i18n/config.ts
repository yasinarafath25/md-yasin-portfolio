export const locales = ["en", "bn"] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = "en";

export const isLang = (v: string): v is Lang => (locales as readonly string[]).includes(v);

/** English lives at the root ("/projects"), Bangla under "/bn" ("/bn/projects"). */
export function href(lang: Lang, path = "/") {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === defaultLang) return p;
  return p === "/" ? `/${lang}` : `/${lang}${p}`;
}

/** Same page in the other language — used by the language switch. */
export function switchPath(pathname: string, to: Lang) {
  const bare = pathname.replace(/^\/(bn|en)(?=\/|$)/, "") || "/";
  return href(to, bare);
}
