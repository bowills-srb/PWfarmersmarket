import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Vendors",
  description:
    "Meet the farmers, bakers, and artisans at Point Washington Farmers Market. All vendors are local producers from the Emerald Coast.",
};

export default async function VendorsPage() {
  const supabase = await createClient();
  const { data: vendors } = await supabase
    .from("vendors")
    .select("*")
    .eq("active", true)
    .order("name");

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <Badge variant="secondary" className="mb-3">Producer-Only Market</Badge>
        <h1 className="font-serif text-5xl font-semibold text-foreground mb-4">
          Our Vendors
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          Every vendor you meet at Point Washington grew it, caught it, raised it, or made it
          themselves. These are the faces behind your food.
        </p>
      </div>

      {vendors && vendors.length > 0 ? (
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
                      <span className="text-5xl">🌾</span>
                    </div>
                  )}
                </div>
                <CardHeader className="pb-2">
                  <CardTitle className="font-serif text-xl">{vendor.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {vendor.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-lg">Vendor listings coming soon!</p>
          <p className="text-sm mt-2">Check back closer to market day.</p>
        </div>
      )}
    </div>
  );
}
