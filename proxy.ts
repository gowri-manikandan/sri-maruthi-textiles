import { NextResponse, type NextRequest } from "next/server";
import { isLocale, isPublished, DEFAULT_LOCALE } from "@/lib/locales";

/**
 * Locale routing — docs/redesign/REDESIGN-SPEC.md, "Languages".
 *
 * Every page lives under app/[lang]. English is the default and its public
 * URLs stay unprefixed ("/", "/collection", "/how-to-order") so the spec's
 * redirect targets and links hold; this proxy rewrites those paths to
 * "/en/..." internally. "/en/..." also resolves directly, and each page's
 * canonical tag points at the unprefixed form. Tamil and Malayalam are
 * always prefixed ("/ta", "/ml/collection").
 *
 * next.config redirects run before this, so "/about-us" is first redirected
 * to "/about" and only then rewritten to "/en/about".
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (isLocale(first)) {
    /* Unpublished translation: send the visitor to the English page. 307,
       not 308, because the page will exist once it is translated. */
    if (first !== DEFAULT_LOCALE) {
      const rest = pathname.slice(first.length + 1) || "/";
      if (!isPublished(first, rest)) {
        const url = request.nextUrl.clone();
        url.pathname = rest;
        return NextResponse.redirect(url, 307);
      }
    }
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  /* Skip Next internals, the API, and anything with a file extension
     (images, sitemap.xml, robots.txt, favicon.ico). */
  matcher: ["/((?!_next|api/|.*\\..*).*)"],
};
