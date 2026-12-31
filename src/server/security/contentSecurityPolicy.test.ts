import { describe, expect, test } from "vitest";
import { buildContentSecurityPolicy } from "@/server/security/contentSecurityPolicy";

describe("in production", () => {
  const policy = buildContentSecurityPolicy({ nonce: "abc123", isDevelopment: false });

  test("only runs scripts that carry the nonce of the request", () => {
    expect(policy).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic';");
  });

  test("never allows inline code or eval", () => {
    expect(policy).not.toContain("unsafe-inline");
    expect(policy).not.toContain("unsafe-eval");
  });

  test("doesn't let other sites frame the page", () => {
    expect(policy).toContain("frame-ancestors 'none'");
  });
});

test("allows eval in development because React needs it to debug", () => {
  const policy = buildContentSecurityPolicy({ nonce: "abc123", isDevelopment: true });

  expect(policy).toContain("'unsafe-eval'");
});
