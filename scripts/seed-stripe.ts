/**
 * Run with: npx tsx scripts/seed-stripe.ts
 *
 * Creates Stripe products & prices for each active membership tier,
 * then updates the stripe_price_id in Supabase.
 *
 * Requires STRIPE_SECRET_KEY, NEXT_PUBLIC_SUPABASE_URL, and
 * SUPABASE_SERVICE_ROLE_KEY to be set in .env.local
 */

import { config } from "dotenv";
import path from "path";

config({ path: path.resolve(process.cwd(), ".env.local") });

import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../lib/supabase/types";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia",
});

const supabase = createClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function main() {
  console.log("Fetching membership tiers from Supabase…");
  const { data: tiers, error } = await supabase
    .from("membership_tiers")
    .select("*")
    .eq("active", true);

  if (error || !tiers?.length) {
    console.error("Failed to fetch tiers:", error?.message ?? "No tiers found");
    process.exit(1);
  }

  for (const tier of tiers) {
    if (tier.stripe_price_id) {
      console.log(`  ✓ ${tier.name} already has stripe_price_id: ${tier.stripe_price_id}`);
      continue;
    }

    console.log(`  Creating Stripe product for "${tier.name}"…`);
    const product = await stripe.products.create({
      name: tier.name,
      description: tier.description ?? undefined,
      metadata: { tier_id: tier.id },
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: tier.price_cents,
      currency: "usd",
      recurring: { interval: "month" },
      metadata: { tier_id: tier.id },
    });

    const { error: updateError } = await supabase
      .from("membership_tiers")
      .update({ stripe_price_id: price.id })
      .eq("id", tier.id);

    if (updateError) {
      console.error(`  ✗ Failed to update ${tier.name}:`, updateError.message);
    } else {
      console.log(`  ✓ ${tier.name}: product=${product.id}  price=${price.id}`);
    }
  }

  console.log("\nDone! Stripe products and prices are set up.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
