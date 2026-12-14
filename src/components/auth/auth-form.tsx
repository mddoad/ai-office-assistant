"use client";

import Link from "next/link";
import { useActionState } from "react";
import { z } from "zod";
import {
  requestPasswordRecovery,
  signIn,
  signInWithGoogle,
  signUp,
  updatePassword,
} from "@/app/actions/auth";

type AuthFormMode = "login" | "signup" | "forgot-password" | "reset-password";
type AuthField = "email" | "password" | "confirmPassword";
type AuthAction = (
  formData: FormData,
) => Promise<{ success: boolean; message: string }>;

type AuthFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors: Partial<Record<AuthField, string>>;
};

const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address.")
  .email("Enter a valid email address.")
  .max(254, "Email addresses must be 254 characters or fewer.");
const passwordSchema = z
  .string()
  .min(1, "Enter your password.")
  .max(256, "Passwords must be 256 characters or fewer.");

const formSchemas = {
  login: z.object({ email: emailSchema, password: passwordSchema }),
  signup: z.object({ email: emailSchema, password: passwordSchema }),
  "forgot-password": z.object({ email: emailSchema }),
  "reset-password": z
    .object({
      password: passwordSchema,
      confirmPassword: z.string().min(1, "Confirm your new password."),
    })
    .refine((values) => values.password === values.confirmPassword, {
      message: "Passwords do not match.",
      path: ["confirmPassword"],
    }),
};

const formActions: Record<AuthFormMode, AuthAction> = {
  login: signIn,
  signup: signUp,
  "forgot-password": requestPasswordRecovery,
  "reset-password": updatePassword,
};

const initialState: AuthFormState = {
  status: "idle",
  message: "",
  fieldErrors: {},
};

const formContent: Record<
  AuthFormMode,
  { title: string; description: string; button: string }
> = {
  login: {
    title: "Welcome back",
    description: "Sign in to continue to your personal workspace.",
    button: "Sign in",
  },
  signup: {
    title: "Create your account",
    description: "Get started with your personal office workspace.",
    button: "Create account",
  },
  "forgot-password": {
    title: "Reset your password",
    description:
      "Enter your account email and we will send recovery instructions if an account exists.",
    button: "Send recovery link",
  },
  "reset-password": {
    title: "Choose a new password",
    description: "Enter and confirm your new account password.",
    button: "Update password",
  },
};

function getFormValues(mode: AuthFormMode, formData: FormData) {
  if (mode === "forgot-password") {
    return { email: formData.get("email") };
  }

  if (mode === "reset-password") {
    return {
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    };
  }

  return {
    email: formData.get("email"),
    password: formData.get("password"),
  };
}

function getFieldErrors(
  issues: z.ZodIssue[],
): Partial<Record<AuthField, string>> {
  const fieldErrors: Partial<Record<AuthField, string>> = {};

  for (const issue of issues) {
    const field = issue.path[0];
    if (
      (field === "email" ||
        field === "password" ||
        field === "confirmPassword") &&
      !fieldErrors[field]
    ) {
      fieldErrors[field] = issue.message;
    }
  }

  return fieldErrors;
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} className="mt-1.5 text-sm text-rose-700">
      {message}
    </p>
  );
}

function GoogleSignInButton({
  action,
  isPending,
  message,
  next,
}: {
  action: (formData: FormData) => void;
  isPending: boolean;
  message: string;
  next: string;
}) {
  return (
    <div className="mt-6">
      <form action={action}>
        <input type="hidden" name="next" value={next} />
        <button
          type="submit"
          disabled={isPending}
          aria-busy={isPending}
          aria-describedby={message ? "google-sign-in-error" : undefined}
          className="min-h-11 w-full rounded-control border border-border bg-background px-4 text-sm font-medium text-foreground transition-colors hover:bg-background/70 disabled:cursor-wait disabled:opacity-70"
        >
          {isPending ? "Connecting to Google..." : "Continue with Google"}
        </button>
      </form>
      {message && (
        <p
          id="google-sign-in-error"
          role="alert"
          aria-live="polite"
          className="mt-2 text-center text-sm text-rose-700"
        >
          {message}
        </p>
      )}
    </div>
  );
}

export function AuthForm({
  mode,
  next = "/",
  oauthCallbackError = false,
}: {
  mode: AuthFormMode;
  next?: string;
  oauthCallbackError?: boolean;
}) {
  const content = formContent[mode];
  const [state, formAction, isPending] = useActionState(
    async (
      _previousState: AuthFormState,
      formData: FormData,
    ): Promise<AuthFormState> => {
      const validation = formSchemas[mode].safeParse(
        getFormValues(mode, formData),
      );

      if (!validation.success) {
        return {
          status: "error",
          message: "Please correct the highlighted fields.",
          fieldErrors: getFieldErrors(validation.error.issues),
        };
      }

      const result = await formActions[mode](formData);

      return {
        status: result.success ? "success" : "error",
        message: result.message,
        fieldErrors: {},
      };
    },
    initialState,
  );
  const [googleState, googleFormAction, isGooglePending] = useActionState(
    async (
      _previousState: { success: boolean; message: string },
      formData: FormData,
    ) => signInWithGoogle(formData),
    { success: true, message: "" },
  );

  const emailError = state.fieldErrors.email;
  const passwordError = state.fieldErrors.password;
  const confirmPasswordError = state.fieldErrors.confirmPassword;

  return (
    <section className="w-full max-w-md rounded-card border border-border bg-surface p-6 shadow-sm sm:p-8">
      <header>
        <p className="text-sm font-semibold text-primary">
          AI OFFICE ASSISTANT
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          {content.title}
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {content.description}
        </p>
      </header>

      {mode === "login" && oauthCallbackError && (
        <p
          role="alert"
          aria-live="polite"
          className="mt-6 rounded-control border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-800"
        >
          Google sign-in couldn&apos;t be completed. Please try again.
        </p>
      )}

      {(mode === "login" || mode === "signup") && (
        <GoogleSignInButton
          action={googleFormAction}
          isPending={isGooglePending}
          message={googleState.success ? "" : googleState.message}
          next={next}
        />
      )}

      {(mode === "login" || mode === "signup") && (
        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">or use email</span>
          <span className="h-px flex-1 bg-border" />
        </div>
      )}

      <form action={formAction} noValidate className="space-y-5">
        {(mode === "login" ||
          mode === "signup" ||
          mode === "forgot-password") && (
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "email-error" : undefined}
              className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary"
            />
            <FieldError id="email-error" message={emailError} />
          </div>
        )}

        {(mode === "login" || mode === "signup") && (
          <div>
            <div className="mb-1.5 flex items-center justify-between gap-3">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground"
              >
                Password
              </label>
              {mode === "login" && (
                <Link
                  href="/forgot-password"
                  className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  Forgot password?
                </Link>
              )}
            </div>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete={
                mode === "signup" ? "new-password" : "current-password"
              }
              required
              maxLength={256}
              aria-invalid={Boolean(passwordError)}
              aria-describedby={passwordError ? "password-error" : undefined}
              className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground focus:border-primary"
            />
            <FieldError id="password-error" message={passwordError} />
          </div>
        )}

        {mode === "reset-password" && (
          <>
            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                New password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                maxLength={256}
                aria-invalid={Boolean(passwordError)}
                aria-describedby={
                  passwordError ? "password-error" : undefined
                }
                className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground focus:border-primary"
              />
              <FieldError id="password-error" message={passwordError} />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-sm font-medium text-foreground"
              >
                Confirm new password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                maxLength={256}
                aria-invalid={Boolean(confirmPasswordError)}
                aria-describedby={
                  confirmPasswordError
                    ? "confirm-password-error"
                    : undefined
                }
                className="min-h-11 w-full rounded-control border border-border bg-surface px-3 text-sm text-foreground focus:border-primary"
              />
              <FieldError
                id="confirm-password-error"
                message={confirmPasswordError}
              />
            </div>
          </>
        )}

        {state.message && (
          <p
            role={state.status === "error" ? "alert" : "status"}
            aria-live="polite"
            className={`rounded-control border px-3 py-2.5 text-sm ${
              state.status === "error"
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="min-h-11 w-full rounded-control bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary/90 disabled:cursor-wait disabled:opacity-70"
        >
          {isPending ? "Please wait..." : content.button}
        </button>
      </form>

      <nav aria-label="Authentication links" className="mt-6 text-center">
        {mode === "login" && (
          <p className="text-sm text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sign up
            </Link>
          </p>
        )}
        {mode === "signup" && (
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>
        )}
        {mode === "forgot-password" && (
          <Link
            href="/login"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Back to sign in
          </Link>
        )}
        {mode === "reset-password" && (
          <Link
            href="/login"
            className="text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Return to sign in
          </Link>
        )}
      </nav>
    </section>
  );
}
