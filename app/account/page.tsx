import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { stripe } from "@/lib/stripe";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Package,
  CreditCard,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";
import { formatDate, formatCurrency } from "@/lib/format";
import { signOut } from "@/app/auth/actions";
import type { Database } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "My Account",
  description: "Manage your Point Washington Farmers Market CSA membership.",
};

interface Props {
  searchParams: Promise<{ subscribed?: string; already_member?: string }>;
}

type MembershipRow = Database["public"]["Tables"]["memberships"]["Row"];
type TierRow = Database["public"]["Tables"]["membership_tiers"]["Row"];
type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

const statusConfig: Record<
  string,
  { label: string; color: string; icon: typeof CheckCircle2 }
> = {
  active: { label: "Active", color: "bg-green-100 text-green-800", icon: CheckCircle2 },
  trialing: { label: "Trial", color: "bg-blue-100 text-blue-800", icon: CheckCircle2 },
  past_due: { label: "Past Due", color: "bg-red-100 text-red-800", icon: AlertCircle },
  canceled: { label: "Canceled", color: "bg-gray-100 text-gray-700", icon: Clock },
  pending: { label: "Pending", color: "bg-yellow-100 text-yellow-800", icon: Clock },
};

export default async function AccountPage({ searchParams }: Props) {
  const { subscribed, already_member } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [
    { data: profileData },
    { data: membershipData },
  ] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single(),
    supabase
      .from("memberships")
      .select("id, user_id, tier_id, stripe_customer_id, stripe_subscription_id, status, current_period_end, pickup_day, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const profile = profileData as Pick<ProfileRow, "full_name"> | null;
  const membership = membershipData as MembershipRow | null;

  // Fetch tier separately to avoid join type issues
  type TierSummary = { name: string; price_cents: number; items_per_week: number };
  let tier: TierSummary | null = null;
  if (membership?.tier_id) {
    const { data } = await supabase
      .from("membership_tiers")
      .select("name, price_cents, items_per_week")
      .eq("id", membership.tier_id)
      .single();
    tier = data as TierSummary | null;
  }

  let portalUrl: string | null = null;
  if (membership?.stripe_customer_id && membership.status !== "canceled") {
    try {
      const session = await stripe.billingPortal.sessions.create({
        customer: membership.stripe_customer_id,
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/account`,
      });
      portalUrl = session.url;
    } catch {
      // Portal not configured yet
    }
  }

  const status = membership?.status ?? null;
  const statusInfo = status ? (statusConfig[status] ?? statusConfig.pending) : null;
  const isActiveMember = status === "active" || status === "trialing";

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      {subscribed === "true" && (
        <div className="mb-6 rounded-xl bg-green-50 border border-green-200 px-5 py-4 flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
          <p className="text-sm text-green-800 font-medium">
            Welcome to the CSA! Your membership is active. See you Saturday!
          </p>
        </div>
      )}
      {already_member === "true" && (
        <div className="mb-6 rounded-xl bg-blue-50 border border-blue-200 px-5 py-4">
          <p className="text-sm text-blue-800">You already have an active membership.</p>
        </div>
      )}

      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            {profile?.full_name ? `Hi, ${profile.full_name.split(" ")[0]}!` : "My Account"}
          </h1>
          <p className="text-muted-foreground mt-1">{user.email}</p>
        </div>
        <form action={signOut}>
          <Button type="submit" variant="ghost" size="sm" className="text-muted-foreground">
            Sign Out
          </Button>
        </form>
      </div>

      {/* Membership status */}
      <section className="mb-8">
        <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
          Membership
        </h2>

        {membership && tier ? (
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="font-serif text-xl">{tier.name}</CardTitle>
                {statusInfo && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${statusInfo.color}`}
                  >
                    <statusInfo.icon className="h-3.5 w-3.5" />
                    {statusInfo.label}
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Monthly cost</p>
                  <p className="font-semibold text-foreground">
                    {formatCurrency(tier.price_cents)} / mo
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">Items per week</p>
                  <p className="font-semibold text-foreground">~{tier.items_per_week}</p>
                </div>
                {membership.current_period_end && (
                  <div>
                    <p className="text-muted-foreground">Next billing date</p>
                    <p className="font-semibold text-foreground">
                      {formatDate(membership.current_period_end)}
                    </p>
                  </div>
                )}
                {membership.pickup_day && (
                  <div>
                    <p className="text-muted-foreground">Pickup day</p>
                    <p className="font-semibold text-foreground capitalize">
                      {membership.pickup_day}
                    </p>
                  </div>
                )}
              </div>

              {isActiveMember && (
                <div className="flex items-center gap-2 text-sm bg-accent/30 rounded-lg px-3 py-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-foreground font-medium">
                    10% member discount active on all market purchases
                  </span>
                </div>
              )}

              <div className="flex gap-3 flex-wrap pt-2">
                <Button asChild size="sm">
                  <Link href="/account/box">
                    <Package className="h-4 w-4 mr-2" /> View My Box
                  </Link>
                </Button>
                {portalUrl ? (
                  <Button asChild variant="outline" size="sm">
                    <a href={portalUrl}>
                      <CreditCard className="h-4 w-4 mr-2" /> Manage Billing
                    </a>
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" disabled>
                    <CreditCard className="h-4 w-4 mr-2" /> Manage Billing
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-dashed">
            <CardContent className="pt-6 text-center">
              <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-foreground font-medium mb-1">No active membership</p>
              <p className="text-sm text-muted-foreground mb-4">
                Join our CSA to get weekly farm-fresh boxes.
              </p>
              <Button asChild>
                <Link href="/membership/checkout">Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </section>

      {/* Quick links */}
      <section>
        <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
          Quick Links
        </h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <Link href="/account/box">
            <Card className="hover:shadow-sm transition-shadow cursor-pointer h-full">
              <CardContent className="pt-5 flex flex-col items-center text-center gap-2">
                <Package className="h-6 w-6 text-primary" />
                <p className="text-sm font-medium text-foreground">My Box</p>
                <p className="text-xs text-muted-foreground">This week&rsquo;s contents</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/vendors">
            <Card className="hover:shadow-sm transition-shadow cursor-pointer h-full">
              <CardContent className="pt-5 flex flex-col items-center text-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                <p className="text-sm font-medium text-foreground">Market</p>
                <p className="text-xs text-muted-foreground">Saturdays 8am–12pm</p>
              </CardContent>
            </Card>
          </Link>
          <Link href="/blog">
            <Card className="hover:shadow-sm transition-shadow cursor-pointer h-full">
              <CardContent className="pt-5 flex flex-col items-center text-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-primary" />
                <p className="text-sm font-medium text-foreground">Blog</p>
                <p className="text-xs text-muted-foreground">Recipes & updates</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>
    </div>
  );
}
