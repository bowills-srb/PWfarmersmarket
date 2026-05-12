"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  content: string;
}

export function MarkdownContent({ content }: Props) {
  return (
    <div className="prose prose-stone max-w-none text-foreground
      prose-headings:font-serif prose-headings:text-foreground
      prose-p:text-muted-foreground prose-p:leading-relaxed
      prose-a:text-primary prose-a:underline
      prose-strong:text-foreground
      prose-blockquote:border-primary prose-blockquote:text-muted-foreground
      prose-code:bg-muted prose-code:rounded prose-code:px-1
      prose-hr:border-border
      prose-li:text-muted-foreground">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}
