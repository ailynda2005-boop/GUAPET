import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReferencesList } from "@/components/site/ReferencesList";
import { articles, articleSources, citationLabel } from "@/data/blog";
import { ProductArticleMedia } from "@/components/site/ProductArticleMedia";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = articles.find((item) => item.slug === params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.title} — Blog GUAPET` : "Artículo no disponible — GUAPET" },
    { name: "description", content: loaderData?.excerpt ?? "Artículo no disponible en Blog GUAPET." },
    { property: "og:title", content: loaderData ? `${loaderData.title} — Blog GUAPET` : "Artículo no disponible — GUAPET" },
    { property: "og:description", content: loaderData?.excerpt ?? "Artículo no disponible en Blog GUAPET." },
    { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" },
    ...(loaderData?.image.startsWith("https://") ? [{ property: "og:image", content: loaderData.image }, { name: "twitter:image", content: loaderData.image }] : []),
    ...(!loaderData ? [{ name: "robots", content: "noindex" }] : []),
  ], links: loaderData ? [{ rel: "canonical", href: `/blog/${loaderData.slug}` }] : [] }),
  component: Article,
  notFoundComponent: ArticleNotFound,
});

function ArticleNotFound() {
  return <section className="container-site py-24 text-center"><h1 className="text-4xl">Artículo no encontrado</h1><Button asChild className="mt-8"><Link to="/blog">Volver al blog</Link></Button></section>;
}

function Article() {
  const article = Route.useLoaderData();
  const bibliography = articleSources(article);
  const next = articles[(articles.findIndex((item) => item.slug === article.slug) + 1) % articles.length];
  return <>
    <section className="bg-beige/60">
      <div className="container-site py-10 md:py-14">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm hover:text-terracotta"><ArrowLeft className="size-4" />Blog GUAPET</Link>
        <p className="eyebrow mt-8">{article.topic}</p>
        <h1 className="mt-3 max-w-4xl text-4xl leading-tight md:text-6xl">{article.number ? `${article.number}. ` : ""}{article.title}</h1>
        <p className="mt-5 max-w-2xl leading-7 text-muted-foreground">{article.excerpt}</p>
      </div>
    </section>
    <article className="container-site py-10 md:py-16">
      <div className="mx-auto max-w-3xl">
        <figure><img src={article.image} alt={article.alt} width={768} height={512} className={`aspect-[3/2] w-full rounded-2xl shadow-soft ${article.suppliedImage ? "object-contain bg-beige" : "object-cover"}`} /><figcaption className="mt-3 text-xs text-muted-foreground">{article.suppliedImage ? "Imagen proporcionada por GUAPET." : "Imagen ilustrativa generada; no representa un modelo específico del catálogo."}</figcaption></figure>
        {article.petType && <p className="mt-6 text-sm text-muted-foreground">Para: {article.petType}</p>}
        <section className="mt-10"><h2 className="text-3xl">{article.number ? "Descripción general" : "Introducción"}</h2><p className="mt-4 leading-8 text-cocoa/80">{article.introduction}</p></section>
        <ProductArticleMedia slug={article.slug} title={article.title} />
        {article.sections.map((section) => <section key={section.title} className="mt-10">
          <h2 className="text-3xl">{section.title}</h2><p className="mt-4 leading-8 text-cocoa/80">{section.text}</p>
          {section.sourceIds.length > 0 && <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">{bibliography.filter((source) => section.sourceIds.includes(source.id)).map((source) => <a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer" className="underline decoration-terracotta/60 underline-offset-4 hover:text-terracotta">({citationLabel(source)})</a>)}</p>}
        </section>)}
        {article.benefits.length > 0 && <section className="mt-10"><h2 className="text-3xl">Beneficios y características</h2><ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-cocoa/80">{article.benefits.map((text) => <li key={text}>{text}</li>)}</ul></section>}
        <section className="mt-10"><h2 className="text-3xl">{article.number ? "Lo más importante: recomendaciones de uso y cuidado" : "Recomendaciones de uso y cuidado"}</h2><ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-cocoa/80">{article.care.map((text) => <li key={text}>{text}</li>)}</ul></section>
        {article.conclusion && <section className="mt-10"><h2 className="text-3xl">Conclusión</h2><p className="mt-4 leading-8 text-cocoa/80">{article.conclusion}</p></section>}
        <p className="mt-8 border-l-2 border-sage pl-5 text-sm leading-7 text-muted-foreground">Información general, no sustituye la valoración veterinaria. Las características y el cuidado dependen del modelo y de las necesidades de cada mascota.</p>
        <section className="mt-12 border-t border-border pt-10"><h2 className="mb-6 text-3xl">Referencias bibliográficas</h2><ReferencesList sources={bibliography} />
          {article.sourceNote && <p className="mt-6 text-sm leading-7 text-muted-foreground">Fuentes indicadas en la ficha original: {article.sourceNote}. Las fuentes respaldan recomendaciones generales, no certifican un modelo comercial.</p>}
          <Button asChild variant="soft" className="mt-8"><Link to="/referencias" search={{ articulo: article.slug }}><BookOpen />Ver fuentes de este artículo</Link></Button>
        </section>
        <section className="mt-12 border-t border-border pt-10"><p className="eyebrow">Accesorios GUAPET</p><h2 className="mt-3 text-3xl">Pequeños detalles para su día a día</h2>
          <p className="mt-4 leading-7 text-muted-foreground">Consulta el catálogo actual de GUAPET. Los temas de este artículo no implican que todos estos accesorios estén disponibles en la tienda.</p>
          {article.productId ? <Button asChild variant="sage" className="mt-6"><Link to="/productos/$id" params={{ id: article.productId }}>Ver producto<ArrowRight /></Link></Button> : <Button asChild variant="sage" className="mt-6"><Link to="/productos" search={{ q: undefined, c: article.category }}>Explorar productos<ArrowRight /></Link></Button>}
        </section>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-8">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm hover:text-terracotta"><ArrowLeft className="size-4" />Todos los artículos</Link>
          {next && <Link to="/blog/$slug" params={{ slug: next.slug }} className="flex min-w-0 max-w-sm items-center gap-3 text-sm hover:text-terracotta"><span>{next.title}</span><ArrowRight className="size-4 shrink-0" /></Link>}
        </div>
      </div>
    </article>
  </>;
}