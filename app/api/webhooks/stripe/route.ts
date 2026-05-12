import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe, getSubscriptionPeriodEnd } from "@/lib/stripe";
import { createServiceClient } from "@/lib/supabase/server";
import { sendSubscriptionConfirmationEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  if (!sig || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const supabase = await createServiceClient();

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        if (session.mode !== "subscription") break;

        const userId = session.metadata?.user_id;
        const tierId = session.metadata?.tier_id;
        const customerId = session.customer as string;
        const subscriptionId = session.subscription as string;

        if (!userId || !tierId) break;

        const [subscription, { data: tier }] = await Promise.all([
          stripe.subscriptions.retrieve(subscriptionId),
          supabase
            .from("membership_tiers")
            .select("name")
            .eq("id", tierId)
            .single(),
        ]);

        const periodEnd = getSubscriptionPeriodEnd(subscription);

        await supabase.from("memberships").upsert({
          user_id: userId,
          tier_id: tierId,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          status: subscription.status,
          current_period_end: periodEnd?.toISOString() ?? null,
        });

        if (session.customer_email && tier?.name) {
          const { data: profile } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", userId)
            .single();

          await sendSubscriptionConfirmationEmail(
            session.customer_email,
            profile?.full_name ?? "",
            tier.name
          ).catch(() => {});
        }
        break;
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as Stripe.Subscription;
        const tierId = sub.metadata?.tier_id;
        const periodEnd = getSubscriptionPeriodEnd(sub);

        type MembershipUpdate = {
          status: string;
          current_period_end: string | null;
          tier_id?: string;
        };
        const updatePayload: MembershipUpdate = {
          status: sub.status,
          current_period_end: periodEnd?.toISOString() ?? null,
        };
        if (tierId) updatePayload.tier_id = tierId;

        await supabase
          .from("memberships")
          .update(updatePayload)
          .eq("stripe_subscription_id", sub.id);
        break;
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as Stripe.Subscription;
        await supabase
          .from("memberships")
          .update({ status: "canceled" })
          .eq("stripe_subscription_id", sub.id);
        break;
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice;
        const subRef = invoice.parent?.subscription_details?.subscription;
        const subId = typeof subRef === "string" ? subRef : subRef?.id;
        if (subId) {
          await supabase
            .from("memberships")
            .update({ status: "past_due" })
            .eq("stripe_subscription_id", subId);
        }
        break;
      }
    }
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json({ error: "Handler error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
