import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Leaf, Package, Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = {
  title: "CSA Membership",
  description:
    "Join Point Washington Farmers Market's CSA program. Get a weekly box of seasonal, locally-grown produce and artisan goods delivered to your door.",
};

const benefits = [
  "Hand-curated weekly box of seasonal produce",
  "Eggs, honey, and artisan goods included in rotation",
  "Flexible pickup or delivery options",
  "Priority access to limited-availability items",
  "10% member discount on market day purchases",
  "Monthly newsletter with recipes and farm updates",
  "Cancel anytime through your account portal",
];

export default async function MembershipPage() {
  const supabase = await createClient();
  const { data: tiers } = await supabase
    .from("membership_tiers")
    .select("*")
    .eq("active", true)
    .order("price_cents");

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-14">
        <Badge variant="secondary" className="mb-3">CSA Membership</Badge>
        <h1 className="font-serif text-5xl md:text-6xl font-semibold text-foreground mb-4">
          Your Weekly Dose of Local Goodness
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Subscribe to our Community Supported Agriculture program and receive a
          hand-picked box of the freshest seasonal produce and local goods each week —
          straight from our market vendors to your table.
        </p>
      </div>

      {/* How It Works */}
      <section className="mb-14">
        <h2 className="font-serif text-3xl font-semibold text-foreground text-center mb-8">
          How It Works
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              icon: <Leaf className="h-8 w-8 text-primary" />,
              title: "Choose Your Share",
              body: "Select the size that fits your household. Small Share for 1–2 people, Family Share for 3–5.",
            },
            {
              icon: <Package className="h-8 w-8 text-primary" />,
              title: "We Pack Your Box",
              body: "Each week our vendors curate the freshest seasonal items and pack your share with care.",
            },
            {
              icon: <Calendar className="h-8 w-8 text-primary" />,
              title: "Pick Up Saturday",
              body: "Grab your box at the market each Saturday morning, or coordinate a local delivery option.",
            },
          ].map((step) => (
            <Card key={step.title} className="text-center p-2">
              <CardContent className="pt-6 flex flex-col items-center gap-3">
                {step.icon}
                <h3 className="font-serif font-semibold text-lg text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="mb-14">
        <h2 className="font-serif text-3xl font-semibold text-foreground text-center mb-8">
          Choose Your Share
        </h2>
        {tiers && tiers.length > 0 ? (
          <div className="grid sm:grid-cols-2 gap-6">
            {tiers.map((tier, i) => (
              <Card key={tier.id} className={`relative ${i === 1 ? "border-primary shadow-md" : ""}`}>
                {i === 1 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-base">
                    <span className="text-3xl font-bold text-foreground">
                      {formatCurrency(tier.price_cents)}
                    </span>
                    <span className="text-muted-foreground"> / month</span>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tier.description}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    ~{tier.items_per_week} items per week
                  </p>
                  <Button asChild className="w-full" variant={i === 1 ? "default" : "outline"}>
                    <Link href="/membership/checkout">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { name: "Small Share", price: "$100/month", items: "~6 items/week", desc: "Perfect for individuals or couples." },
              { name: "Family Share", price: "$180/month", items: "~11 items/week", desc: "Ideal for families of 3–5.", popular: true },
            ].map((tier, i) => (
              <Card key={tier.name} className={`relative ${tier.popular ? "border-primary shadow-md" : ""}`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">Most Popular</Badge>
                  </div>
                )}
                <CardHeader className="pb-4">
                  <CardTitle className="font-serif text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-3xl font-bold text-foreground">
                    {tier.price}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{tier.desc}</p>
                  <p className="text-sm font-medium text-foreground">{tier.items}</p>
                  <Button asChild className="w-full" variant={i === 1 ? "default" : "outline"}>
                    <Link href="/membership/checkout">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Benefits */}
      <section className="bg-accent/20 rounded-2xl p-8 mb-14">
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
          Member Benefits
        </h2>
        <ul className="grid sm:grid-cols-2 gap-3">
          {benefits.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary mt-0.5 shrink-0" />
              <span className="text-sm text-muted-foreground">{benefit}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ teaser */}
      <section className="text-center">
        <p className="text-muted-foreground mb-4">
          Have questions about our CSA program?
        </p>
        <div className="flex justify-center gap-4">
          <Button asChild variant="outline">
            <Link href="/about#faq">Read the FAQ</Link>
          </Button>
          <Button asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
