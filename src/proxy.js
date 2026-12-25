import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";

export function proxy(request) {
  const url = request.nextUrl.clone();
  // Match only noncanonical casing. A case-insensitive redirect would loop.
  const canonical = "/projects/il-primo-penthouse";
  if (url.pathname.toLowerCase() === canonical && url.pathname !== canonical) {
    url.pathname = canonical;
    return NextResponse.redirect(url, 308);
  }
  const headers = new Headers(request.headers);
  headers.set("x-calibro-path", url.pathname);
  if (process.env.NODE_ENV === "development") return NextResponse.next({ request: { headers } });
  const nonce = randomBytes(18).toString("base64");
  // Only the English homepage embeds Google Maps.
  const frames = url.pathname === "/" ? "frame-src 'self' https://www.google.com/maps https://www.google.com/maps/; " : "";
  const policy = `default-src 'self'; ${frames}script-src 'self' 'nonce-${nonce}'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests`;
  headers.set("Content-Security-Policy", policy);
  headers.set("x-nonce", nonce);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/|assets/|img/|video/|api/enquiry|robots.txt|sitemap.xml|llms.txt|apple-icon.png|icon.svg).*)"],
};