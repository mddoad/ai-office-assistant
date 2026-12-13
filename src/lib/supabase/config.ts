type SupabasePublicConfig = {
  url: string;
  publishableKey: string;
};

export function getSupabasePublicConfig(): SupabasePublicConfig {
  const urlValue = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();

  if (!urlValue) {
    throw new Error(
      'Missing required environment variable "NEXT_PUBLIC_SUPABASE_URL".',
    );
  }

  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();

  if (!publishableKey) {
    throw new Error(
      'Missing required environment variable "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY".',
    );
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(urlValue);
  } catch {
    throw new Error(
      'Environment variable "NEXT_PUBLIC_SUPABASE_URL" must be a valid HTTP(S) URL.',
    );
  }

  if (
    (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") ||
    parsedUrl.username ||
    parsedUrl.password ||
    parsedUrl.pathname !== "/" ||
    parsedUrl.search ||
    parsedUrl.hash
  ) {
    throw new Error(
      'Environment variable "NEXT_PUBLIC_SUPABASE_URL" must be a valid HTTP(S) project URL without embedded credentials or a path.',
    );
  }

  return {
    url: parsedUrl.origin,
    publishableKey,
  };
}
