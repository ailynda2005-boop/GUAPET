import { getProductMedia } from "@/data/blog-media";

export function ProductArticleMedia({ slug, title }: { slug: string; title: string }) {
  const media = getProductMedia(slug);
  if (!media) return null;
  return <>
    <section className="mt-10"><h2 className="text-3xl">Descripción del producto</h2><p className="mt-4 leading-8 text-cocoa/80">{media.description}</p></section>
    <section className="mt-10" aria-label="Renders 3D del producto">
      <h2 className="text-3xl">El producto desde dos perspectivas</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{media.renders.map((src, index) => <figure key={src}>
        <img src={src} alt={`Render 3D de ${title}: ${index === 0 ? "vista principal" : "segunda perspectiva"}`} width={768} height={512} loading="lazy" className="aspect-[3/2] w-full rounded-2xl border border-border object-cover" />
        <figcaption className="mt-3 text-sm font-bold text-forest">Render 3D · {index === 0 ? "Vista principal" : "Segunda perspectiva"}</figcaption>
      </figure>)}</div>
      <p className="mt-4 text-xs leading-6 text-muted-foreground">Renders ilustrativos generados, no especificaciones de un modelo comercial. Los detalles pueden variar entre vistas.</p>
    </section>
    <section className="mt-10" aria-label="Videos demostrativos del producto"><h2 className="text-3xl">Videos demostrativos</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">{media.videos.map((video, index) => <div key={video.title} className="min-w-0">
        {video.src ? <video controls playsInline preload="metadata" aria-label={`${title}: ${video.title}`} className="aspect-video w-full rounded-2xl bg-forest"><source src={video.src} type="video/mp4" />Tu navegador no admite este video.</video> : <div className="flex aspect-video flex-col justify-center rounded-2xl border-2 border-dashed border-forest/40 bg-sage/25 p-5"><p className="text-sm font-bold text-forest">Video {index + 1} pendiente</p><p className="mt-2 text-sm leading-6 text-cocoa">{video.description}</p></div>}
        <h3 className="mt-3 text-lg">{video.title}</h3>
      </div>)}</div>
    </section>
  </>;
}