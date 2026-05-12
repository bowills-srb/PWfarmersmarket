"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";

export async function createCheckoutSession(tierId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=/membership`);
  }

  // Fetch tier + profile
  const [{ data: tier }, { data: profile }] = await Promise.all([
    supabase
      .from("membership_tiers")
      .select("id, name, stripe_price_id, price_cents")
      .eq("id", tierId)
      .single(),
    supabase.from("profiles").select("full_name").eq("id", user.id).single(),
  ]);

  if (!tier?.stripe_price_id) {
    throw new Error("Membership tier is not available for purchase yet.");
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{ price: tier.stripe_price_id, quantity: 1 }],
    customer_email: user.email,
    metadata: { user_id: user.id, tier_id: tierId },
    subscription_data: {
      metadata: { user_id: user.id, tier_id: tierId },
    },
    client_reference_id: user.id,
    success_url: `${siteUrl}/account?subscribed=true`,
    cancel_url: `${siteUrl}/membership`,
  });

  redirect(session.url!);
}
