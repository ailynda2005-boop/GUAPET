import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, getProduct } from "@/data/products";
import { useCart } from "@/lib/cart";
import { whatsappLink } from "@/config/site";
import { toast } from "sonner";

export const Route = createFileRoute("/carrito")({
  head: () => ({
    meta: [
      { title: "Carrito — GUAPET" },
      { name: "description", content: "Revisa los accesorios de tu carrito GUAPET." },
      { property: "og:title", content: "Carrito — GUAPET" },
      { property: "og:description", content: "Tu carrito de compras GUAPET." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { lines, setQty, remove, subtotal } = useCart();
  const summary = lines.map((l) => { const p = getProduct(l.id); return p && p.price !== null ? `• ${l.qty} × ${p.name} (${formatPrice(p.price * l.qty)})` : ""; }).join("\n");

  return (
    <section className="container-site py-16">
      <h1 className="text-4xl md:text-5xl">Tu carrito</h1>
      {lines.length === 0 ? (
        <div className="mt-12 rounded-2xl bg-beige/60 p-12 text-center">
          <p className="text-muted-foreground">Tu carrito está vacío.</p>
          <Button asChild className="mt-6"><Link to="/productos" search={{ q: undefined, c: undefined }}>Explorar productos</Link></Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="divide-y divide-border">
            {lines.map((l) => {
              const p = getProduct(l.id); if (!p || p.price === null) return null;
              return (
                <li key={l.id} className="flex items-center gap-5 py-5">
                  <img src={p.images[0]} alt={p.name} className="size-24 rounded-xl object-cover" />
                  <div className="flex-1">
                    <Link to="/productos/$id" params={{ id: p.id }} className="font-display text-lg">{p.name}</Link>
                    <p className="text-sm text-muted-foreground">{formatPrice(p.price)} c/u</p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-border">
                      <button aria-label="Restar" className="p-2" onClick={() => setQty(p.id, l.qty - 1)}><Minus className="size-3" /></button>
                      <span className="w-7 text-center text-sm font-semibold">{l.qty}</span>
                      <button aria-label="Sumar" className="p-2" onClick={() => setQty(p.id, l.qty + 1)}><Plus className="size-3" /></button>
                    </div>
                  </div>
                  <p className="font-semibold">{formatPrice(p.price * l.qty)}</p>
                  <button aria-label="Eliminar" onClick={() => { remove(p.id); toast("Producto eliminado"); }} className="p-2 text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
                </li>
              );
            })}
          </ul>
          <aside className="h-fit rounded-2xl bg-card p-7 shadow-soft">
            <div className="flex justify-between text-lg"><span>Subtotal</span><span className="font-semibold">{formatPrice(subtotal)}</span></div>
            <p className="mt-2 text-xs text-muted-foreground">El envío y el pago en línea se configurarán próximamente. Por ahora, confirma tu pedido por WhatsApp.</p>
            <Button asChild variant="terracotta" size="lg" className="mt-6 w-full">
              <a href={whatsappLink(`Hola GUAPET, quiero hacer este pedido:\n${summary}\nSubtotal: ${formatPrice(subtotal)}`)} target="_blank" rel="noreferrer">Confirmar pedido por WhatsApp</a>
            </Button>
            <Button variant="soft" size="lg" className="mt-3 w-full" onClick={() => toast("El pago en línea estará disponible próximamente.")}>Pagar en línea</Button>
          </aside>
        </div>
      )}
    </section>
  );
}
