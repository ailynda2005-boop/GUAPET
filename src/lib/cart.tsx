import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { canPurchase, getProduct } from "@/data/products";

export type CartLine = { id: string; qty: number };
type Ctx = {
  lines: CartLine[];
  add: (id: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};
const CartContext = createContext<Ctx | null>(null);
const KEY = "guapet-cart";

export function cartSubtotal(lines: CartLine[]) {
  return lines.reduce((s, l) => s + (getProduct(l.id)?.price ?? 0) * l.qty, 0);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setLines(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch { /* ignore */ }
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem(KEY, JSON.stringify(lines)); }, [lines, ready]);

  const add = (id: string, qty = 1) => {
    const product = getProduct(id);
    if (!product || !canPurchase(product)) return;
    setLines((ls) => ls.some((l) => l.id === id) ? ls.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l)) : [...ls, { id, qty }]);
  };
  const setQty = (id: string, qty: number) =>
    setLines((ls) => (qty <= 0 ? ls.filter((l) => l.id !== id) : ls.map((l) => (l.id === id ? { ...l, qty } : l))));
  const remove = (id: string) => setLines((ls) => ls.filter((l) => l.id !== id));
  const clear = () => setLines([]);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  return <CartContext.Provider value={{ lines, add, setQty, remove, clear, count, subtotal: cartSubtotal(lines) }}>{children}</CartContext.Provider>;
}
export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart fuera de CartProvider");
  return c;
}
