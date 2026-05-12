import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/vendors`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/membership`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.5 },
  ];

  try {
    const supabase = await createClient();

    const [{ data: vendors }, { data: posts }] = await Promise.all([
      supabase.from("vendors").select("slug").eq("active", true),
      supabase.from("blog_posts").select("slug, updated_at").eq("published", true),
    ]);

    const vendorRoutes: MetadataRoute.Sitemap = (vendors ?? []).map((v) => ({
      url: `${baseUrl}/vendors/${v.slug}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

    const postRoutes: MetadataRoute.Sitemap = (posts ?? []).map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...vendorRoutes, ...postRoutes];
  } catch {
    return staticRoutes;
  }
}
