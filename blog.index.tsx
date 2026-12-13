import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { BlogCard } from "@/components/site/BlogCard";
import { Button } from "@/components/ui/button";
import { articles } from "@/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({ meta: [
    { title: "Blog GUAPET — Accesorios para perros y gatos" },
    { name: "description", content: "Veinte artículos sobre alimentación, paseos, juego e higiene para elegir y cuidar accesorios de perros y gatos." },
    { property: "og:title", content: "Blog GUAPET — Accesorios para perros y gatos" },
    { property: "og:description", content: "Información sobre accesorios con recomendaciones de uso y fuentes consultadas." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/blog" }] }),
  component: Blog,
});

function Blog() {
  return <>
    <PageHeader eyebrow="Pequeños detalles, grandes momentos" title="Blog GUAPET" text="Ideas y criterios para elegir los accesorios que acompañan a perros y gatos en su día a día." />
    <section className="container-site py-14 md:py-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">Alimentación · Paseos · Juego · Cuidado</p>
        <Button asChild variant="soft"><Link to="/referencias" search={{ articulo: undefined }}><BookOpen />Fuentes consultadas</Link></Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{articles.map((article) => <BlogCard key={article.slug} article={article} />)}</div>
    </section>
  </>;
}