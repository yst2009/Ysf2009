import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SITE_URL, SITE_HOST } from "@/config/site";

/**
 * When the portfolio runs on a custom domain (NEXT_PUBLIC_SITE_URL set to a
 * non-vercel.app host), every *.vercel.app host permanently redirects to it.
 * While the site still lives on the vercel.app domain, nothing is redirected.
 */
export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const canonical = new URL(SITE_URL);
  const usesCustomDomain = !canonical.hostname.endsWith(".vercel.app");

  if (usesCustomDomain && host.endsWith(".vercel.app") && host !== SITE_HOST) {
    const url = request.nextUrl.clone();
    url.protocol = canonical.protocol;
    url.host = canonical.host;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
