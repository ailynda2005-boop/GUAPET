import { Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatPrice, stockLabel, type Product } from "@/data/products";
import { useCart } from "@/lib/cart";

export function ProductCard({ p }: { p: Product }) {
  const { add } = useCart();
  const out = p.stock === "agotado";
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-transform duration-300 motion-safe:hover:-translate-y-1">
      <Link to="/productos/$id" params={{ id: p.id }} className="relative block aspect-square overflow-hidden bg-beige">
        <img src={p.images[0]} alt={p.name} loading="lazy" width={1024} height={1024} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-honey px-3 py-1 text-[11px] font-bold text-forest">{p.category}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-lg leading-snug">{p.name}</h3>
          {p.price !== null && <span className="shrink-0 font-extrabold text-forest">{formatPrice(p.price)}</span>}
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{p.description}</p>
        <p className={`text-xs font-semibold ${out ? "text-destructive" : "text-sage-foreground/80"}`}>● {stockLabel[p.stock]}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Button asChild variant="soft" size="sm" className="flex-1"><Link to="/productos/$id" params={{ id: p.id }}>Ver producto</Link></Button>
          {p.price === null || p.stock === "consultar" ? <Button asChild variant="sage" size="sm" className="flex-1"><Link to="/productos/$id" params={{ id: p.id }}>Consultar</Link></Button> : <Button variant="sage" size="sm" className="flex-1" disabled={out}
            onClick={() => { add(p.id); toast.success(`${p.name} se agregó al carrito`); }}>Agregar al carrito</Button>}
        </div>
      </div>
    </article>
  );
}
