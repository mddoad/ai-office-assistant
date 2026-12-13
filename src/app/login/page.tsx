import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Sign in | AI Office Assistant",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-5 py-8 sm:px-8">
      <AuthForm mode="login" />
    </div>
  );
}
