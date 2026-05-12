import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Reset your Point Washington Farmers Market account password.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary font-serif text-xl font-semibold mb-6">
            <Leaf className="h-5 w-5" />
            Point Washington
          </Link>
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-2">
            Reset your password
          </h1>
          <p className="text-muted-foreground text-sm">
            Enter your email and we&rsquo;ll send you a reset link.
          </p>
        </div>
        <ForgotPasswordForm />
        <p className="text-center text-sm text-muted-foreground mt-4">
          <Link href="/login" className="hover:text-foreground transition-colors">
            Back to sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
