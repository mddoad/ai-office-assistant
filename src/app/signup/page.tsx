import type { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";

export const metadata: Metadata = {
  title: "Create account | AI Office Assistant",
};

export default function SignupPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-background px-5 py-8 sm:px-8">
      <AuthForm mode="signup" />
    </div>
  );
}
