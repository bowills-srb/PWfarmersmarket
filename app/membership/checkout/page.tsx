import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckoutButton } from "@/components/checkout-button";
import { formatCurrency } from "@/lib/format";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Join CSA — Checkout",
  description: "Complete your CSA membership subscription.",
};

export default async function CheckoutPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirect=/membership/checkout");

  const { data: existingMembership } = await supabase
    .from("memberships")
    .select("id, status")
    .eq("user_id", user.id)
    .in("status", ["active", "trialing"])
    .maybeSingle();

  if (existingMembership) redirect("/account?already_member=true");

  const { data: tiers } = await supabase
    .from("membership_tiers")
    .select("*")
    .eq("active", true)
    .order("price_cents");

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-10 text-center">
        <Badge variant="secondary" className="mb-3">CSA Membership</Badge>
        <h1 className="font-serif text-4xl font-semibold text-foreground mb-3">
          Choose Your Share
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto">
          You&rsquo;re one step away from weekly farm-fresh goodness. Select your share size to continue.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        {(tiers ?? []).map((tier, i) => (
          <Card key={tier.id} className={`relative ${i === 1 ? "border-primary shadow-md" : ""}`}>
            {i === 1 && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
              </div>
            )}
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-2xl">{tier.name}</CardTitle>
              <div className="mt-1">
                <span className="text-3xl font-bold text-foreground">
                  {formatCurrency(tier.price_cents)}
                </span>
                <span className="text-muted-foreground text-sm"> / month</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{tier.description}</p>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" />
                <span>~{tier.items_per_week} items per week</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-primary" />
                <span>10% market day discount</span>
              </div>
              <CheckoutButton tierId={tier.id} tierName={tier.name} isPrimary={i === 1} />
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Secured by Stripe. Cancel anytime from your account portal. No hidden fees.
      </p>
    </div>
  );
}
