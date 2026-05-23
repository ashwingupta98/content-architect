import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function Markdown({ children, className = "" }) {
    return (
        <div
            className={`prose prose-invert max-w-none
      prose-headings:font-display prose-headings:tracking-[-0.02em]
      prose-h1:text-3xl prose-h1:sm:text-4xl prose-h1:font-semibold prose-h1:leading-tight prose-h1:mb-4
      prose-h2:text-xl prose-h2:sm:text-2xl prose-h2:font-semibold prose-h2:mt-8 prose-h2:mb-3 prose-h2:text-[hsl(0_0%_98%)]
      prose-h3:text-base prose-h3:sm:text-lg prose-h3:font-semibold prose-h3:mt-6 prose-h3:mb-2 prose-h3:text-[hsl(0_0%_94%)]
      prose-p:leading-relaxed prose-p:text-[hsl(var(--foreground)/0.88)] prose-p:text-[15px]
      prose-strong:text-foreground prose-strong:font-semibold
      prose-a:text-[hsl(var(--ring))] prose-a:no-underline hover:prose-a:underline
      prose-code:font-mono prose-code:bg-[hsl(var(--accent))] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-[hsl(190_95%_70%)] prose-code:before:content-none prose-code:after:content-none
      prose-pre:bg-[hsl(240_12%_7%)] prose-pre:border prose-pre:border-border
      prose-ul:my-3 prose-li:my-1 prose-li:text-[hsl(var(--foreground)/0.88)]
      prose-blockquote:border-l-2 prose-blockquote:border-[hsl(190_95%_55%/0.4)] prose-blockquote:text-[hsl(var(--foreground)/0.88)] prose-blockquote:not-italic
      prose-hr:border-border
      ${className}`}
            data-testid="markdown-content"
        >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{children || ""}</ReactMarkdown>
        </div>
    );
}
