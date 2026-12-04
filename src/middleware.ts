import { NextResponse, type NextRequest } from "next/server";

// English is served at the root ("/", "/projects"); Bangla under "/bn".
// Internally every page lives in app/[lang], so root paths are rewritten to /en/….
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // "/en/…" is not a public URL — send it to the clean English URL.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/bn" || pathname.startsWith("/bn/")) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip API routes, Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!api|_next|sitemap.xml|robots.txt|favicon.ico|.*\\..*).*)"],
};
