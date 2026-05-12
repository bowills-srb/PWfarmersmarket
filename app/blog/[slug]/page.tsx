import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { formatDate } from "@/lib/format";
import { MarkdownContent } from "@/components/markdown-content";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("title, excerpt, cover_image_url")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt ?? undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt ?? undefined,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();

  if (!post) notFound();

  return (
    <article className="container mx-auto px-4 py-12 max-w-3xl">
      <Button asChild variant="ghost" className="mb-6 -ml-2">
        <Link href="/blog">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to Blog
        </Link>
      </Button>

      <Badge variant="secondary" className="mb-3">Market News</Badge>

      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4 leading-tight">
        {post.title}
      </h1>

      {post.published_at && (
        <p className="text-sm text-muted-foreground mb-8">
          {formatDate(post.published_at)}
        </p>
      )}

      {post.cover_image_url && (
        <div className="relative aspect-video rounded-xl overflow-hidden mb-8 border border-border">
          <Image
            src={post.cover_image_url}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>
      )}

      {post.excerpt && (
        <p className="text-lg text-muted-foreground leading-relaxed mb-8 border-l-4 border-primary pl-4 italic">
          {post.excerpt}
        </p>
      )}

      <MarkdownContent content={post.content_md} />
    </article>
  );
}
