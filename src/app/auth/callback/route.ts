import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getSafeRedirectPath } from "@/lib/supabase/auth-redirect";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const isGoogleOAuth = requestUrl.searchParams.get("flow") === "google";
  const redirectTo = getSafeRedirectPath(requestUrl.searchParams.get("next"));
  const failureUrl = isGoogleOAuth
    ? new URL("/login?auth=oauth-error", requestUrl.origin)
    : new URL("/?auth=callback-error", requestUrl.origin);

  if (!code) {
    return NextResponse.redirect(failureUrl);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    return NextResponse.redirect(failureUrl);
  }

  return NextResponse.redirect(new URL(redirectTo, requestUrl.origin));
}
