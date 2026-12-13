import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { getSupabasePublicConfig } from "@/lib/supabase/config";

const PROTECTED_ROUTE_PREFIXES = [
  "/chat",
  "/tasks",
  "/meetings",
  "/documents",
];
const PRIVATE_CACHE_CONTROL = "private, no-store, max-age=0, must-revalidate";

function isProtectedRoute(pathname: string): boolean {
  return (
    pathname === "/" ||
    PROTECTED_ROUTE_PREFIXES.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    )
  );
}

function copyAuthResponseState(
  source: NextResponse,
  destination: NextResponse,
): void {
  source.cookies.getAll().forEach((cookie) => {
    destination.cookies.set(cookie);
  });

  for (const name of ["cache-control", "expires", "pragma"]) {
    const value = source.headers.get(name);
    if (value) {
      destination.headers.set(name, value);
    }
  }
}

function preventCaching(response: NextResponse): void {
  response.headers.set("Cache-Control", PRIVATE_CACHE_CONTROL);
  response.headers.set("Pragma", "no-cache");
}

export async function proxy(request: NextRequest) {
  const { url, publishableKey } = getSupabasePublicConfig();
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });

        supabaseResponse = NextResponse.next({ request });

        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });

        Object.entries(headers).forEach(([name, value]) => {
          supabaseResponse.headers.set(name, value);
        });
      },
    },
  });

  const { data, error } = await supabase.auth.getClaims();

  if (isProtectedRoute(request.nextUrl.pathname)) {
    preventCaching(supabaseResponse);

    if (error || typeof data?.claims?.sub !== "string") {
      const loginResponse = NextResponse.redirect(
        new URL("/login", request.url),
      );
      copyAuthResponseState(supabaseResponse, loginResponse);
      preventCaching(loginResponse);
      return loginResponse;
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
