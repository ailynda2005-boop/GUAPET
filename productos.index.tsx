import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/data/products";

type Search = { q?: string | undefined; c?: string | undefined };

export const Route = createFileRoute("/productos/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s["q"] === "string" && s["q"] ? s["q"] : undefined,
    c: typeof s["c"] === "string" && s["c"] ? s["c"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Productos — GUAPET" },
      { name: "description", content: "Catálogo de accesorios para perros y gatos: collares, camas, comederos, juguetes y más." },
      { property: "og:title", content: "Productos — GUAPET" },
      { property: "og:description", content: "Explora el catálogo de accesorios para mascotas de GUAPET." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Catalog,
});

function Catalog() {
  const { q, c } = Route.useSearch();
  const navigate = Route.useNavigate();
  const term = (q ?? "").toLowerCase();
  const list = products.filter((p) => (!c || p.category === c) && (!term || `${p.name} ${p.description} ${p.category}`.toLowerCase().includes(term)));

  return (
    <>
      <PageHeader eyebrow="Tienda" title="Accesorios para cada momento" text="Consulta los productos de GUAPET. Los artículos marcados «ejemplo» son demostraciones; confirma precio y disponibilidad de las nuevas fichas antes de comprar." />
      <section className="container-site py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2">
            {[undefined, ...categories].map((cat) => (
              <Link key={cat ?? "all"} to="/productos" search={{ q, c: cat }}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${c === cat ? "border-cocoa bg-cocoa text-ivory" : "border-border hover:bg-beige"}`}>
                {cat ?? "Todos"}
              </Link>
            ))}
          </div>
          <input defaultValue={q} placeholder="Buscar productos…" aria-label="Buscar productos"
            onChange={(e) => navigate({ search: { c, q: e.target.value || undefined }, replace: true })}
            className="w-full rounded-full border border-border bg-card px-5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring md:w-72" />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">{list.length} producto{list.length !== 1 && "s"}</p>
        {list.length ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        ) : (
          <p className="mt-16 text-center text-muted-foreground">No encontramos productos con esos filtros.</p>
        )}
      </section>
    </>
  );
}
