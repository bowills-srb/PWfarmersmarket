import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function SignUpConfirmPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <p className="text-5xl mb-4">✉️</p>
        <h1 className="font-serif text-3xl font-semibold text-foreground mb-3">
          Check your email
        </h1>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          We sent you a confirmation link. Click it to activate your account,
          then come back to sign in.
        </p>
        <Button asChild variant="outline">
          <Link href="/login">Back to Sign In</Link>
        </Button>
      </div>
    </div>
  );
}
