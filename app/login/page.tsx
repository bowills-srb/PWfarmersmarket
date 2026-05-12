import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Point Washington Farmers Market account.",
};

interface Props {
  searchParams: Promise<{ redirect?: string; error?: string }>;
}

export default async function LoginPage({ searchParams }: Props) {
  const { redirect, error } = await searchParams;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary font-serif text-xl font-semibold mb-6">
            <Leaf className="h-5 w-5" />
            Point Washington
          </Link>
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-2">
            Welcome back
          </h1>
          <p className="text-muted-foreground text-sm">
            Don&rsquo;t have an account?{" "}
            <Link href="/signup" className="text-primary hover:underline font-medium">
              Sign up
            </Link>
          </p>
        </div>
        {error === "auth_callback_failed" && (
          <div className="mb-4 rounded-md bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
            Authentication failed. Please try again.
          </div>
        )}
        <LoginForm redirectTo={redirect} />
        <p className="text-center text-sm text-muted-foreground mt-4">
          <Link href="/forgot-password" className="hover:text-foreground transition-colors">
            Forgot your password?
          </Link>
        </p>
      </div>
    </div>
  );
}
