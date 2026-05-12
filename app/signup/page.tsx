import type { Metadata } from "next";
import Link from "next/link";
import { SignUpForm } from "@/components/auth/signup-form";
import { Leaf } from "lucide-react";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Sign up for Point Washington Farmers Market to join our CSA membership program.",
};

export default function SignUpPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-primary font-serif text-xl font-semibold mb-6">
            <Leaf className="h-5 w-5" />
            Point Washington
          </Link>
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-2">
            Create your account
          </h1>
          <p className="text-muted-foreground text-sm">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>
        <SignUpForm />
      </div>
    </div>
  );
}
