import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { z } from "zod";
import { PageHeader } from "@/components/site/PageHeader";
import { ReferencesList } from "@/components/site/ReferencesList";
import { Button } from "@/components/ui/button";
import { articles, articleSources } from "@/data/blog";

export const Route = createFileRoute("/referencias")({
  validateSearch: (search) => z.object({ articulo: z.string().optional() }).parse(search),
  head: () => ({ meta: [
    { title: "Referencias y fuentes consultadas — GUAPET" },
    { name: "description", content: "Fuentes bibliográficas reales del Blog GUAPET, organizadas por artículo en formato APA 7." },
    { property: "og:title", content: "Referencias y fuentes consultadas — GUAPET" },
    { property: "og:description", content: "Consulta las publicaciones e instituciones que respaldan nuestros artículos de accesorios para mascotas." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" },
  ], links: [{ rel: "canonical", href: "/referencias" }] }),
  component: References,
});

function References() {
  const { articulo } = Route.useSearch();
  const selected = articles.find((article) => article.slug === articulo);
  const visible = selected ? [selected] : articles;
  return <>
    <PageHeader eyebrow="Blog GUAPET" title="Referencias y fuentes consultadas" text="Publicaciones de instituciones de bienestar animal y profesionales veterinarios, organizadas por artículo." />
    <section className="container-site py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm hover:text-terracotta"><ArrowLeft className="size-4" />Volver al blog</Link>
          {selected && <Button asChild variant="soft"><Link to="/referencias" search={{ articulo: undefined }}>Todas las referencias</Link></Button>}
        </div>
        <p className="mb-10 text-sm leading-7 text-muted-foreground">Referencias en formato APA, séptima edición. «s. f.» indica que la fuente no muestra una fecha de publicación verificable. Las letras distinguen obras de la misma autoría y año. Se conserva el título original de cada publicación.</p>
        {visible.map((article) => <section key={article.slug} className="border-t border-border py-10">
          <p className="eyebrow">{article.topic}</p><h2 className="mb-6 mt-3 text-3xl">{article.title}</h2>
          <ReferencesList sources={articleSources(article)} />
          <Button asChild variant="soft" className="mt-7"><Link to="/blog/$slug" params={{ slug: article.slug }}>Leer artículo<ArrowRight /></Link></Button>
        </section>)}
      </div>
    </section>
  </>;
}