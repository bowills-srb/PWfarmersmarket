import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Globe, ExternalLink, ArrowLeft } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: vendor } = await supabase
    .from("vendors")
    .select("name, description")
    .eq("slug", slug)
    .eq("active", true)
    .single();

  if (!vendor) return { title: "Vendor Not Found" };

  return {
    title: vendor.name,
    description: vendor.description ?? undefined,
    openGraph: { title: vendor.name, description: vendor.description ?? undefined },
  };
}

export default async function VendorPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: vendor } = await supabase
    .from("vendors")
    .select("*")
    .eq("slug", slug)
    .eq("active", true)
    .single();

  if (!vendor) notFound();

  const social = vendor.social_links as Record<string, string> | null;

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Button asChild variant="ghost" className="mb-6 -ml-2">
        <Link href="/vendors">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Vendors
        </Link>
      </Button>

      {vendor.image_url && (
        <div className="relative aspect-video rounded-xl overflow-hidden mb-8 border border-border">
          <Image
            src={vendor.image_url}
            alt={vendor.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      <Badge variant="secondary" className="mb-3">Market Vendor</Badge>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">
        {vendor.name}
      </h1>

      {vendor.description && (
        <p className="text-lg text-muted-foreground leading-relaxed mb-8">
          {vendor.description}
        </p>
      )}

      {/* Links */}
      <div className="flex flex-wrap gap-3">
        {vendor.website_url && (
          <Button asChild variant="outline" size="sm">
            <a href={vendor.website_url} target="_blank" rel="noopener noreferrer">
              <Globe className="h-4 w-4 mr-2" /> Visit Website
            </a>
          </Button>
        )}
        {social?.instagram && (
          <Button asChild variant="outline" size="sm">
            <a href={`https://instagram.com/${social.instagram}`} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" /> Instagram
            </a>
          </Button>
        )}
        {social?.facebook && (
          <Button asChild variant="outline" size="sm">
            <a href={social.facebook} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" /> Facebook
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
