import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, ParkingMeter, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Point Washington Farmers Market — our story, mission, market hours, parking info, and frequently asked questions.",
};

const faqs = [
  {
    q: "Do I need to bring cash?",
    a: "Most vendors accept major credit cards and mobile payments, but we recommend bringing some cash as a backup. Our ATM is located near the main entrance.",
  },
  {
    q: "Are dogs allowed?",
    a: "Well-behaved leashed dogs are welcome at the market. Please clean up after your pet and keep them away from food displays.",
  },
  {
    q: "Is the market open year-round?",
    a: "Yes! We operate every Saturday from 8am to noon, rain or shine. We may occasionally adjust hours or location during major holidays — follow us on social media for updates.",
  },
  {
    q: "How do I become a vendor?",
    a: "We love welcoming new local vendors! Please reach out via our contact form with details about your products. We prioritize local producers and artisans from Walton and Okaloosa counties.",
  },
  {
    q: "What is a CSA membership?",
    a: "CSA stands for Community Supported Agriculture. Our membership program lets you subscribe to a weekly box of seasonal market goods, hand-picked by our vendors, delivered or available for pickup each week.",
  },
  {
    q: "Is there parking available?",
    a: "Free parking is available in the main lot adjacent to the market grounds. Overflow parking is available on the grass field to the east.",
  },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      {/* Header */}
      <div className="mb-12">
        <Badge variant="secondary" className="mb-3">Our Story</Badge>
        <h1 className="font-serif text-5xl font-semibold text-foreground mb-4">
          Rooted in Community
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
          What started as a small gathering of neighbors sharing surplus garden produce
          has grown into the heart of the Point Washington community.
        </p>
      </div>

      {/* Story */}
      <section className="mb-16 prose prose-stone max-w-none">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Point Washington Farmers Market began in the spring of 2012 when a handful
              of local growers decided there had to be a better way to share the bounty of
              Florida&rsquo;s unique growing seasons with their neighbors. What started with
              six tables and a hand-painted sign on a borrowed folding table has become a
              beloved Saturday tradition for the entire Emerald Coast.
            </p>
            <p>
              Our market is proudly producer-only — meaning every vendor you meet is the
              person who grew, raised, caught, or made what they&rsquo;re selling. You won&rsquo;t
              find resellers here. You&rsquo;ll find farmers with dirt under their fingernails,
              bakers who were up at 4am, and artisans who pour their hearts into their craft.
            </p>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Our mission is simple: connect the people of Santa Rosa Beach and the
              surrounding communities with the freshest, most delicious local food and
              goods our region has to offer — while supporting the farmers and makers who
              sustain our land and culture.
            </p>
            <p>
              We believe that knowing where your food comes from matters. Every dollar spent
              at our market stays in the local economy, supports sustainable agriculture, and
              helps preserve the character of our coastal community.
            </p>
          </div>
        </div>
      </section>

      {/* Market Info */}
      <section className="mb-16">
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-6">
          Visit the Market
        </h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Hours</h3>
                  <p className="text-sm text-muted-foreground">
                    Every Saturday<br />
                    8:00am – 12:00pm<br />
                    Year-round
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Location</h3>
                  <p className="text-sm text-muted-foreground">
                    123 Cabbage Rose Ln<br />
                    Santa Rosa Beach, FL<br />
                    32459
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <ParkingMeter className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Parking</h3>
                  <p className="text-sm text-muted-foreground">
                    Free parking in main lot<br />
                    Overflow on east field<br />
                    Bike racks available
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <HelpCircle className="h-6 w-6 text-primary" />
          <h2 className="font-serif text-3xl font-semibold text-foreground">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <Card key={i}>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
