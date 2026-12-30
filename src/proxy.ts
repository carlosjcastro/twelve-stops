import { type NextRequest, NextResponse } from "next/server";
import { buildContentSecurityPolicy } from "@/server/security/contentSecurityPolicy";

const POLICY_HEADER = "Content-Security-Policy";

export function proxy(request: NextRequest) {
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
