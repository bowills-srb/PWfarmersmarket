"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signIn, signInWithMagicLink } from "@/app/auth/actions";

const initialPasswordState = { error: "" };
const initialMagicState = { error: "", sent: false };

interface Props {
  redirectTo?: string;
}

export function LoginForm({ redirectTo }: Props) {
  const [mode, setMode] = useState<"password" | "magic">("password");

  const [passwordState, passwordAction, passwordPending] = useActionState(
    signIn,
    initialPasswordState
  );
  const [magicState, magicAction, magicPending] = useActionState(
    signInWithMagicLink,
    initialMagicState
  );

  if (magicState.sent) {
    return (
      <div className="text-center bg-accent/20 rounded-xl p-8">
        <p className="text-4xl mb-3">✉️</p>
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
          Magic link sent!
        </h3>
        <p className="text-sm text-muted-foreground">
          Check your email for a sign-in link. It expires in 1 hour.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* Mode toggle */}
      <div className="flex rounded-lg border border-border p-1 mb-6 bg-muted/30">
        <button
          type="button"
          className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
            mode === "password"
              ? "bg-background shadow-sm text-foreground font-medium"
              : "text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setMode("password")}
        >
          Password
        </button>
        <button
          type="button"
          className={`flex-1 py-1.5 text-sm rounded-md transition-colors ${
            mode === "magic"
              ? "bg-background shadow-sm text-foreground font-medium"
              : "text-muted-foreground hover:text-foreground"
          }`}
          onClick={() => setMode("magic")}
        >
          Magic Link
        </button>
      </div>

      {mode === "password" ? (
        <form action={passwordAction} className="space-y-5">
          {redirectTo && (
            <input type="hidden" name="redirect" value={redirectTo} />
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="jane@example.com" required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" placeholder="••••••••" required />
          </div>
          {passwordState.error && (
            <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
              {passwordState.error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={passwordPending}>
            {passwordPending ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      ) : (
        <form action={magicAction} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="magic-email">Email</Label>
            <Input
              id="magic-email"
              name="email"
              type="email"
              placeholder="jane@example.com"
              required
            />
          </div>
          {magicState.error && (
            <p className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md px-3 py-2">
              {magicState.error}
            </p>
          )}
          <Button type="submit" className="w-full" disabled={magicPending}>
            {magicPending ? "Sending link..." : "Send Magic Link"}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            We&rsquo;ll email you a one-click sign-in link. No password needed.
          </p>
        </form>
      )}
    </div>
  );
}
