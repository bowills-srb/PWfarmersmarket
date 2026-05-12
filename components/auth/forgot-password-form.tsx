"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { resetPassword } from "@/app/auth/actions";

const initialState = { error: "", sent: false };

export function ForgotPasswordForm() {
  const [state, formAction, isPending] = useActionState(resetPassword, initialState);

  if (state.sent) {
    return (
      <div className="text-center bg-accent/20 rounded-xl p-8">
        <p className="text-4xl mb-3">✉️</p>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          Reset link sent!
        </h3>
        <p className="text-sm text-muted-foreground">
          If that email is in our system, you&rsquo;ll receive a password reset link shortly.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" placeholder="jane@example.com" required />
      </div>
      {state.error && (
        <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
          {state.error}
        </p>
      )}
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Sending..." : "Send Reset Link"}
      </Button>
    </form>
  );
}
