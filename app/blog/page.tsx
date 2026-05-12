import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Recipes, farm stories, seasonal updates, and market news from Point Washington Farmers Market.",
};

const PAGE_SIZE = 9;

interface Props {
  searchParams: Promise<{ page?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, parseInt(page ?? "1", 10));
  const from = (currentPage - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  const supabase = await createClient();
  const { data: posts, count } = await supabase
    .from("blog_posts")
    .select("id, slug, title, excerpt, cover_image_url, published_at", { count: "exact" })
    .eq("published", true)
    .order("published_at", { ascending: false })
    .range(from, to);

  const totalPages = Math.ceil((count ?? 0) / PAGE_SIZE);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-10">
        <Badge variant="secondary" className="mb-3">Market News</Badge>
        <h1 className="font-serif text-5xl font-semibold text-foreground mb-4">Blog</h1>
        <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
          Recipes, farm stories, seasonal spotlights, and updates from the market.
        </p>
      </div>

      {posts && posts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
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
                        <span className="text-5xl">📖</span>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <CardDescription className="text-xs">
                      {post.published_at ? formatDate(post.published_at) : ""}
                    </CardDescription>
                    <CardTitle className="font-serif text-xl leading-snug">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={`/blog?page=${currentPage - 1}`}
                  className="px-4 py-2 rounded-md border border-border text-sm hover:bg-accent transition-colors"
                >
                  Previous
                </Link>
              )}
              <span className="px-4 py-2 text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/blog?page=${currentPage + 1}`}
                  className="px-4 py-2 rounded-md border border-border text-sm hover:bg-accent transition-colors"
                >
                  Next
                </Link>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="text-center py-20 text-muted-foreground">
          <p className="text-lg">No posts yet.</p>
          <p className="text-sm mt-2">Check back soon for recipes and market updates!</p>
        </div>
      )}
    </div>
  );
}
