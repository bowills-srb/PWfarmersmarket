import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Package, CheckCircle2, Clock } from "lucide-react";
import { formatDate } from "@/lib/format";
import type { Database } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "My Box",
  description: "View this week's CSA box contents and pickup information.",
};

type MembershipRow = Database["public"]["Tables"]["memberships"]["Row"];
type TierRow = Database["public"]["Tables"]["membership_tiers"]["Row"];
type PickupWeekRow = Database["public"]["Tables"]["pickup_weeks"]["Row"];
type BoxContentsRow = Database["public"]["Tables"]["box_contents"]["Row"];

export default async function AccountBoxPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: membershipData } = await supabase
    .from("memberships")
    .select("id, pickup_day, tier_id, status, user_id, stripe_customer_id, stripe_subscription_id, current_period_end, created_at")
    .eq("user_id", user.id)
    .in("status", ["active", "trialing"])
    .maybeSingle();

  const membership = membershipData as MembershipRow | null;

  if (!membership) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        <Button asChild variant="ghost" className="mb-6 -ml-2">
          <Link href="/account">
            <ArrowLeft className="h-4 w-4 mr-1" /> Back to Account
          </Link>
        </Button>
        <div className="text-center py-16">
          <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="font-serif text-3xl font-semibold text-foreground mb-3">
            No Active Membership
          </h1>
          <p className="text-muted-foreground mb-6">
            You need an active CSA membership to view box contents.
          </p>
          <Button asChild>
            <Link href="/membership/checkout">Join the CSA</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Fetch tier name
  type TierSummary = { name: string; items_per_week: number };
  let tier: TierSummary | null = null;
  if (membership.tier_id) {
    const { data } = await supabase
      .from("membership_tiers")
      .select("name, items_per_week")
      .eq("id", membership.tier_id)
      .single();
    tier = data as TierSummary | null;
  }

  // Find current or upcoming pickup week
  const today = new Date().toISOString().split("T")[0];
  const { data: weekData } = await supabase
    .from("pickup_weeks")
    .select("id, week_start_date, pickup_date, status, notes")
    .gte("pickup_date", today)
    .order("pickup_date")
    .limit(1)
    .maybeSingle();

  const currentWeek = weekData as PickupWeekRow | null;

  // Get box contents for this week
  let boxContents: BoxContentsRow | null = null;
  if (currentWeek) {
    const { data } = await supabase
      .from("box_contents")
      .select("id, pickup_week_id, membership_id, items, picked_up")
      .eq("pickup_week_id", currentWeek.id)
      .eq("membership_id", membership.id)
      .maybeSingle();
    boxContents = data as BoxContentsRow | null;
  }

  const items = Array.isArray(boxContents?.items) ? (boxContents!.items as string[]) : [];

  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <Button asChild variant="ghost" className="mb-6 -ml-2">
        <Link href="/account">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Account
        </Link>
      </Button>

      <div className="mb-8">
        <Badge variant="secondary" className="mb-3">
          {tier?.name ?? "CSA Member"}
        </Badge>
        <h1 className="font-serif text-4xl font-semibold text-foreground mb-2">
          Your Weekly Box
        </h1>
        {membership.pickup_day && (
          <p className="text-muted-foreground">
            Pickup day:{" "}
            <span className="font-medium text-foreground capitalize">
              {membership.pickup_day}
            </span>
          </p>
        )}
      </div>

      {currentWeek ? (
        <Card className="mb-6">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="font-serif text-xl">
                Week of {formatDate(currentWeek.week_start_date)}
              </CardTitle>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  currentWeek.status === "ready"
                    ? "bg-green-100 text-green-800"
                    : "bg-yellow-100 text-yellow-800"
                }`}
              >
                {currentWeek.status === "ready" ? "Ready for pickup" : "Coming soon"}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Pickup: {formatDate(currentWeek.pickup_date)}
            </p>
          </CardHeader>
          <CardContent>
            {items.length > 0 ? (
              <>
                <p className="text-sm font-medium text-foreground mb-3">
                  This week&rsquo;s items:
                </p>
                <ul className="grid grid-cols-2 gap-2">
                  {items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-foreground">{String(item)}</span>
                    </li>
                  ))}
                </ul>
                {boxContents?.picked_up && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-green-700 bg-green-50 rounded-lg px-3 py-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    Box has been picked up
                  </div>
                )}
              </>
            ) : (
              <div className="flex items-center gap-3 py-4 text-muted-foreground">
                <Clock className="h-5 w-5 shrink-0" />
                <p className="text-sm">
                  Box contents haven&rsquo;t been assigned yet. Check back closer to pickup day!
                </p>
              </div>
            )}
            {currentWeek.notes && (
              <div className="mt-4 bg-muted/40 rounded-lg px-3 py-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">Note: </span>
                {currentWeek.notes}
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="border-dashed mb-6">
          <CardContent className="pt-6 text-center">
            <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-foreground font-medium mb-1">No upcoming pickup week</p>
            <p className="text-sm text-muted-foreground">
              The next pickup week hasn&rsquo;t been scheduled yet.
            </p>
          </CardContent>
        </Card>
      )}

      <Card className="bg-accent/10 border-accent/40">
        <CardContent className="pt-5 text-sm text-muted-foreground leading-relaxed">
          <p className="font-medium text-foreground mb-1">Pickup Reminder</p>
          <p>
            Bring your confirmation email to the market. Your box will be at the
            CSA pickup table near the main entrance. Pickup closes at noon — after
            that, uncollected boxes are donated to local food banks.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
