"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { validateRequest } from "@/lib/server/validation";
import { createClient } from "@/lib/supabase/server";
import {
  getAuthCallbackUrl,
  getRequestOrigin,
  getSafeRedirectPath,
} from "@/lib/supabase/auth-redirect";

type AuthActionResult = {
  success: boolean;
  message: string;
};

const EmailSchema = z.string().trim().email().max(254);
const PasswordSchema = z.string().min(1).max(256);

const SignUpSchema = z
  .object({
    email: EmailSchema,
    password: PasswordSchema,
    redirectTo: z.string(),
  })
  .strict();

const SignInSchema = z
  .object({
    email: EmailSchema,
    password: PasswordSchema,
  })
  .strict();

const RecoverySchema = z
  .object({
    email: EmailSchema,
    redirectTo: z.string(),
  })
  .strict();

const UpdatePasswordSchema = z
  .object({
    password: PasswordSchema,
    confirmPassword: PasswordSchema,
  })
  .strict()
  .refine((data) => data.password === data.confirmPassword);

const INVALID_CREDENTIALS_MESSAGE =
  "We couldn't sign you in with those details. Check them and try again.";
const INVALID_SIGN_UP_MESSAGE =
  "We couldn't create your account. Check your details and try again.";
const GENERIC_RECOVERY_MESSAGE =
  "If an account exists for that email, a recovery link will be sent.";
const GOOGLE_SIGN_IN_ERROR_MESSAGE =
  "We couldn't start Google sign-in. Please try again.";

function formValue(formData: FormData, name: string, fallback = ""): unknown {
  return formData.get(name) ?? fallback;
}

function invalidForm(message: string): AuthActionResult {
  return { success: false, message };
}

export async function signUp(formData: FormData): Promise<AuthActionResult> {
  const validation = validateRequest(SignUpSchema, {
    email: formValue(formData, "email"),
    password: formValue(formData, "password"),
    redirectTo: formValue(formData, "redirectTo", "/"),
  });

  if (!validation.success) {
    return invalidForm("Enter a valid email address and password.");
  }

  const origin = await getRequestOrigin();

  if (!origin) {
    return invalidForm("We couldn't complete sign-up. Please try again.");
  }

  const redirectTo = getSafeRedirectPath(validation.data.redirectTo);
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: validation.data.email,
    password: validation.data.password,
    options: {
      emailRedirectTo: getAuthCallbackUrl(origin, redirectTo),
    },
  });

  if (error) {
    return invalidForm(INVALID_SIGN_UP_MESSAGE);
  }

  if (!data.session) {
    return {
      success: true,
      message:
        "Check your email for a confirmation link. You are not signed in until you confirm your email.",
    };
  }

  redirect(redirectTo);
}

export async function signIn(formData: FormData): Promise<AuthActionResult> {
  const validation = validateRequest(SignInSchema, {
    email: formValue(formData, "email"),
    password: formValue(formData, "password"),
  });

  if (!validation.success) {
    return invalidForm(INVALID_CREDENTIALS_MESSAGE);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: validation.data.email,
    password: validation.data.password,
  });

  if (error || !data.session) {
    return invalidForm(INVALID_CREDENTIALS_MESSAGE);
  }

  redirect("/");
}

export async function signInWithGoogle(
  formData: FormData,
): Promise<AuthActionResult> {
  const origin = await getRequestOrigin();

  if (!origin) {
    return invalidForm(GOOGLE_SIGN_IN_ERROR_MESSAGE);
  }

  const redirectTo = getSafeRedirectPath(formValue(formData, "next", "/"));
  const callbackUrl = new URL(getAuthCallbackUrl(origin, redirectTo));
  callbackUrl.searchParams.set("flow", "google");

  const supabase = await createClient();
  let authUrl: string;

  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callbackUrl.toString() },
    });

    if (error || !data.url) {
      return invalidForm(GOOGLE_SIGN_IN_ERROR_MESSAGE);
    }

    authUrl = data.url;
  } catch {
    return invalidForm(GOOGLE_SIGN_IN_ERROR_MESSAGE);
  }

  redirect(authUrl);
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error("Unable to sign out. Please try again.");
  }

  revalidatePath("/", "layout");
  redirect("/login", "replace");
}

export async function requestPasswordRecovery(
  formData: FormData,
): Promise<AuthActionResult> {
  const validation = validateRequest(RecoverySchema, {
    email: formValue(formData, "email"),
    redirectTo: formValue(formData, "redirectTo", "/auth/reset-password"),
  });

  if (!validation.success) {
    return invalidForm("Enter a valid email address.");
  }

  const origin = await getRequestOrigin();

  if (!origin) {
    return invalidForm("We couldn't process your request. Please try again.");
  }

  const redirectTo = getSafeRedirectPath(validation.data.redirectTo);
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(
    validation.data.email,
    {
      redirectTo: getAuthCallbackUrl(origin, redirectTo),
    },
  );

  if (error) {
    return invalidForm("We couldn't process your request. Please try again later.");
  }

  return { success: true, message: GENERIC_RECOVERY_MESSAGE };
}

export async function updatePassword(
  formData: FormData,
): Promise<AuthActionResult> {
  const validation = validateRequest(UpdatePasswordSchema, {
    password: formValue(formData, "password"),
    confirmPassword: formValue(formData, "confirmPassword"),
  });

  if (!validation.success) {
    return invalidForm("Enter matching password values.");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: validation.data.password,
  });

  if (error) {
    return invalidForm("We couldn't update your password. Please try again.");
  }

  redirect("/");
}
