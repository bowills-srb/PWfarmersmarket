"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { createCheckoutSession } from "@/app/membership/checkout/actions";

interface Props {
  tierId: string;
  tierName: string;
  isPrimary?: boolean;
}

export function CheckoutButton({ tierId, tierName, isPrimary }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      className="w-full"
      variant={isPrimary ? "default" : "outline"}
      disabled={isPending}
      onClick={() => startTransition(() => createCheckoutSession(tierId))}
    >
      {isPending ? "Redirecting to checkout..." : `Get ${tierName}`}
    </Button>
  );
}
