import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X, PawPrint } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/mayoristas", label: "Mayoristas" },
  { to: "/contacto", label: "Contacto" },
  { to: "/blog", label: "Blog" },
  { to: "/referencias", label: "Referencias" },
] as const;

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/productos", search: { q: q || undefined, c: undefined } });
    setSearching(false); setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur-md">
      <div className="container-site flex h-18 items-center justify-between gap-4 py-4">
        <Link to="/" className="flex items-center gap-2 font-display text-3xl font-semibold text-foreground"><PawPrint className="size-7 rounded-full bg-primary p-1" />GUAPET</Link>
        <nav className="hidden items-center gap-5 lg:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
              className="rounded-full px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary/20 data-[status=active]:bg-primary/30">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Buscar" onClick={() => setSearching((v) => !v)}><Search className="size-5" /></Button>
          <Button variant="ghost" size="icon" aria-label="Mi cuenta" onClick={() => toast("Las cuentas de usuario estarán disponibles próximamente.")} className="hidden sm:inline-flex"><User className="size-5" /></Button>
          <Link to="/carrito" aria-label="Carrito" className="relative rounded-full p-2 hover:bg-honey hover:text-forest">
            <ShoppingBag className="size-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-honey text-[10px] font-bold text-forest">{count}</span>}
          </Link>
          <Button variant="ghost" size="icon" aria-label="Menú" onClick={() => setOpen((v) => !v)} className="lg:hidden">{open ? <X className="size-5" /> : <Menu className="size-5" />}</Button>
        </div>
      </div>
      {searching && (
        <form onSubmit={submit} className="container-site pb-4 animate-fade-up">
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar accesorios…"
            className="w-full rounded-full border border-border bg-card px-5 py-3 text-sm text-cocoa outline-none focus:ring-2 focus:ring-ring" />
        </form>
      )}
      {open && (
        <nav className="container-site flex flex-col gap-1 pb-4 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold text-foreground hover:bg-secondary/20">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}
