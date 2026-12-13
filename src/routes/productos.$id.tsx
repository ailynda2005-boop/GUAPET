import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { formatPrice, getProduct, products, stockLabel } from "@/data/products";
import { useCart } from "@/lib/cart";

export const Route = createFileRoute("/productos/$id")({
  loader: ({ params }) => {
    const p = getProduct(params.id);
    if (!p) throw notFound();
    return { id: p.id, name: p.name, description: p.description };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} — GUAPET` },
          { name: "description", content: loaderData.description },
          { property: "og:title", content: `${loaderData.name} — GUAPET` },
          { property: "og:description", content: loaderData.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Producto no encontrado — GUAPET" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="container-site py-32 text-center">
      <h1 className="text-4xl">Producto no encontrado</h1>
      <Link to="/productos" search={{ q: undefined, c: undefined }} className="mt-6 inline-block text-terracotta underline">Volver al catálogo</Link>
    </div>
  ),
  component: Detail,
});

function Detail() {
  const { id } = Route.useLoaderData();
  const p = getProduct(id);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  if (!p) return null;
  const out = p.stock === "agotado";
  const related = products.filter((r) => r.id !== p.id && r.category === p.category).concat(products.filter((r) => r.id !== p.id && r.category !== p.category)).slice(0, 3);

  return (
    <>
      <section className="container-site grid gap-12 py-12 md:grid-cols-2 md:py-16">
        <div>
          <div className="aspect-square overflow-hidden rounded-3xl bg-beige">
            <img key={img} src={p.images[img]} alt={p.name} className="size-full object-cover animate-fade-up" />
          </div>
          {p.images.length > 1 && (
            <div className="mt-4 flex gap-3">
              {p.images.map((src, i) => (
                <button key={i} onClick={() => setImg(i)} aria-label={`Imagen ${i + 1}`}
                  className={`size-20 overflow-hidden rounded-xl border-2 ${i === img ? "border-terracotta" : "border-transparent"}`}>
                  <img src={src} alt="" className="size-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="md:pt-6">
          <Link to="/productos" search={{ c: p.category, q: undefined }} className="eyebrow">{p.category}</Link>
          <h1 className="mt-3 text-4xl md:text-5xl">{p.name}</h1>
          <p className="mt-4 text-2xl text-terracotta">{p.price === null ? "Consultar precio" : formatPrice(p.price)}</p>
          <p className="mt-6 text-cocoa/75">{p.description}</p>
          {p.petType && <p className="mt-4 text-sm text-muted-foreground">Para: {p.petType}</p>}
          {p.articleSlug && <Button asChild variant="soft" className="mt-6"><Link to="/blog/$slug" params={{ slug: p.articleSlug }}>Leer artículo y recomendaciones</Link></Button>}
          <ul className="mt-6 space-y-2 text-sm">
            {p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-sage">●</span>{f}</li>)}
          </ul>
          <p className={`mt-6 text-sm font-semibold ${out ? "text-destructive" : ""}`}>Disponibilidad: {stockLabel[p.stock]}</p>
          {p.price === null || p.stock === "consultar" ? <div className="mt-8"><Button asChild variant="terracotta" size="lg"><Link to="/contacto">Consultar producto</Link></Button><p className="mt-4 text-sm text-muted-foreground">Confirma precio, talla y disponibilidad con GUAPET antes de comprar.</p></div> :
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full border border-border">
              <button aria-label="Restar" className="p-3" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="size-4" /></button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button aria-label="Sumar" className="p-3" onClick={() => setQty((q) => q + 1)}><Plus className="size-4" /></button>
            </div>
            <Button size="lg" variant="terracotta" disabled={out}
              onClick={() => { add(p.id, qty); toast.success(`${qty} × ${p.name} agregado al carrito`); }}>
              {out ? "Agotado" : "Agregar al carrito"}
            </Button>
          </div>}
        </div>
      </section>
      <section className="container-site py-12">
        <h2 className="text-3xl">También te puede gustar</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
      </section>
    </>
  );
}
