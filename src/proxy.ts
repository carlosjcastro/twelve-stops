import { type NextRequest, NextResponse } from "next/server";
import { detectLocale } from "@/features/language/detectLocale";
import { isLocale } from "@/features/language/locales";
import { buildContentSecurityPolicy } from "@/server/security/contentSecurityPolicy";

const POLICY_HEADER = "Content-Security-Policy";

function redirectToLocale(request: NextRequest) {
  const url = request.nextUrl.clone();
  const locale = detectLocale(request.headers.get("accept-language"));
  url.pathname = `/${locale}${url.pathname === "/" ? "" : url.pathname}`;

  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language");

  return response;
}

function continueWithPolicy(request: NextRequest) {
  const policy = buildContentSecurityPolicy({
    nonce: btoa(crypto.randomUUID()),
    isDevelopment: process.env.NODE_ENV === "development",
  });

  const headers = new Headers(request.headers);
  headers.set(POLICY_HEADER, policy);

  const response = NextResponse.next({ request: { headers } });
  response.headers.set(POLICY_HEADER, policy);

  return response;
}

export function proxy(request: NextRequest) {
  const [, firstSegment = ""] = request.nextUrl.pathname.split("/");

  return isLocale(firstSegment) ? continueWithPolicy(request) : redirectToLocale(request);
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|icon.svg).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
