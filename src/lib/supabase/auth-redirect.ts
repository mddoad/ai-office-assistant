import "server-only";

import { headers } from "next/headers";

const FALLBACK_REDIRECT_PATH = "/";
const AUTH_CALLBACK_PATH = "/auth/callback";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export function getSafeRedirectPath(value: unknown): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\u0000-\u001f\u007f]/.test(value)
  ) {
    return FALLBACK_REDIRECT_PATH;
  }

  try {
    const destination = new URL(value, "https://internal.invalid");

    if (
      destination.origin !== "https://internal.invalid" ||
      destination.pathname === AUTH_CALLBACK_PATH
    ) {
      return FALLBACK_REDIRECT_PATH;
    }

    return `${destination.pathname}${destination.search}`;
  } catch {
    return FALLBACK_REDIRECT_PATH;
  }
}

export async function getRequestOrigin(): Promise<string | null> {
  const originHeader = (await headers()).get("origin");

  if (!originHeader) {
    return null;
  }

  try {
    const origin = new URL(originHeader);
    const isLocalHttp =
      origin.protocol === "http:" && LOCAL_HOSTS.has(origin.hostname);

    if (
      origin.origin !== originHeader ||
      origin.username ||
      origin.password ||
      origin.pathname !== "/" ||
      origin.search ||
      origin.hash ||
      (origin.protocol !== "https:" && !isLocalHttp)
    ) {
      return null;
    }

    return origin.origin;
  } catch {
    return null;
  }
}

export function getAuthCallbackUrl(origin: string, nextPath: string): string {
  const callbackUrl = new URL(AUTH_CALLBACK_PATH, origin);
  callbackUrl.searchParams.set("next", getSafeRedirectPath(nextPath));
  return callbackUrl.toString();
}
