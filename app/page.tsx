import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Calendar, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Point Washington Farmers Market — Santa Rosa Beach, FL",
  description:
    "Fresh produce, artisan goods, and CSA memberships at Point Washington Farmers Market. Every Saturday 8am–12pm in Santa Rosa Beach, FL.",
  openGraph: {
    title: "Point Washington Farmers Market",
    description: "Fresh, local, seasonal. Every Saturday in Santa Rosa Beach, FL.",
  },
};

export default async function HomePage() {
  const supabase = await createClient();

  const [{ data: vendors }, { data: posts }] = await Promise.all([
    supabase.from("vendors").select("*").eq("active", true).limit(6),
    supabase
      .from("blog_posts")
      .select("id, slug, title, excerpt, cover_image_url, published_at")
      .eq("published", true)
      .order("published_at", { ascending: false })
      .limit(3),
  ]);

  return (
    <>
      {/* Schema.org LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Point Washington Farmers Market",
            description:
              "Fresh local produce, artisan goods, and CSA memberships at Point Washington Farmers Market.",
            url: process.env.NEXT_PUBLIC_SITE_URL,
            address: {
              "@type": "PostalAddress",
              streetAddress: "123 Cabbage Rose Ln",
              addressLocality: "Santa Rosa Beach",
              addressRegion: "FL",
              postalCode: "32459",
              addressCountry: "US",
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: 30.3882,
              longitude: -86.2272,
            },
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "08:00",
              closes: "12:00",
            },
            email: "hello@pwfarmersmarket.com",
          }),
        }}
      />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-accent/40 via-background to-background overflow-hidden">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              Every Saturday · 8am – 12pm
            </Badge>
            <h1 className="font-serif text-5xl md:text-7xl font-semibold leading-tight text-foreground mb-6">
              Fresh from the <span className="text-primary">Gulf Coast</span> to your table.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              Join us every Saturday morning at Point Washington for locally-grown produce,
              artisan goods, and the warmth of a true Florida community market.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg">
                <Link href="/membership/checkout">Join Our CSA</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/vendors">Meet the Vendors</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary/5 pointer-events-none" />
        <div className="absolute -bottom-12 right-12 w-64 h-64 rounded-full bg-secondary/10 pointer-events-none" />
      </section>

      {/* Market Info Strip */}
      <section className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <Calendar className="h-6 w-6 opacity-80" />
              <p className="font-semibold">Every Saturday</p>
              <p className="text-sm opacity-80">Year-round market</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Clock className="h-6 w-6 opacity-80" />
              <p className="font-semibold">8:00am – 12:00pm</p>
              <p className="text-sm opacity-80">Rain or shine</p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <MapPin className="h-6 w-6 opacity-80" />
              <p className="font-semibold">123 Cabbage Rose Ln</p>
              <p className="text-sm opacity-80">Santa Rosa Beach, FL 32459</p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Embed */}
      <section className="py-12 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="rounded-xl overflow-hidden border border-border shadow-sm h-64 md:h-80">
            <iframe
              title="Point Washington Farmers Market location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3381.2!2d-86.2272!3d30.3882!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDIzJzE3LjUiTiA4NsKwMTMnMzcuOSJX!5e0!3m2!1sen!2sus!4v1"
            />
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      {vendors && vendors.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                  Meet Our Vendors
                </h2>
                <p className="text-muted-foreground mt-2">
                  Farmers, bakers, and artisans who make the market special.
                </p>
              </div>
              <Button asChild variant="ghost" className="hidden sm:flex">
                <Link href="/vendors">
                  All vendors <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map((vendor) => (
                <Link key={vendor.id} href={`/vendors/${vendor.slug}`}>
                  <Card className="group h-full hover:shadow-md transition-shadow cursor-pointer">
                    <div className="aspect-video relative bg-accent/30 rounded-t-lg overflow-hidden">
                      {vendor.image_url ? (
                        <Image
                          src={vendor.image_url}
                          alt={vendor.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <span className="text-4xl">🌿</span>
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg font-serif">{vendor.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {vendor.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-6 sm:hidden">
              <Button asChild variant="outline" className="w-full">
                <Link href="/vendors">See all vendors</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      {posts && posts.length > 0 && (
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                  From the Market Blog
                </h2>
                <p className="text-muted-foreground mt-2">
                  Recipes, farm stories, and seasonal updates.
                </p>
              </div>
              <Button asChild variant="ghost" className="hidden sm:flex">
                <Link href="/blog">
                  All posts <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="group h-full hover:shadow-md transition-shadow cursor-pointer">
                    <div className="aspect-video relative bg-accent/30 rounded-t-lg overflow-hidden">
                      {post.cover_image_url ? (
                        <Image
                          src={post.cover_image_url}
                          alt={post.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <span className="text-4xl">📝</span>
                        </div>
                      )}
                    </div>
                    <CardHeader className="pb-2">
                      <CardDescription className="text-xs">
                        {post.published_at ? formatDate(post.published_at) : ""}
                      </CardDescription>
                      <CardTitle className="text-lg font-serif leading-snug">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {post.excerpt}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Membership CTA */}
      <section className="py-20 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            Get the best of the market delivered weekly.
          </h2>
          <p className="text-lg opacity-90 mb-8 leading-relaxed">
            Join our CSA program and receive a hand-curated box of seasonal produce
            and local goods every week.
          </p>
          <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link href="/membership">Learn About CSA Membership</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
