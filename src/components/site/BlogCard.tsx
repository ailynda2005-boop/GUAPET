import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { BlogArticle } from "@/data/blog";

export function BlogCard({ article }: { article: BlogArticle }) {
  return <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
    <Link to="/blog/$slug" params={{ slug: article.slug }} aria-label={article.title} className="group block overflow-hidden">
      <img src={article.image} alt={article.alt} width={768} height={512} loading="lazy" className="aspect-[3/2] w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" />
    </Link>
    <div className="flex flex-1 flex-col items-start p-6">
      <p className="eyebrow">{article.topic}</p>
      <h2 className="mt-3 text-2xl leading-snug"><Link to="/blog/$slug" params={{ slug: article.slug }} className="hover:text-terracotta">{article.number ? `${article.number}. ` : ""}{article.title}</Link></h2>
      <p className="mb-6 mt-3 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
      <Button asChild variant="soft" className="mt-auto"><Link to="/blog/$slug" params={{ slug: article.slug }}>Leer artículo<ArrowRight /></Link></Button>
    </div>
  </article>;
}