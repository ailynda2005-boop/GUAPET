import { suppliedProducts } from "@/data/catalog-additions";
import collar from "@/assets/p-collar.jpg";
import bed from "@/assets/p-bed.jpg";
import bowl from "@/assets/p-bowl.jpg";
import hero from "@/assets/hero.jpg";

// PRODUCTOS DE DEMOSTRACIÓN — reemplazar por el catálogo real (preparado para migrar a una base de datos).
export type Product = {
  id: string;
  name: string;
  category: string;
  price: number | null;
  description: string;
  features: string[];
  stock: "disponible" | "pocas" | "agotado" | "consultar";
  images: string[];
  featured?: boolean;
  articleSlug?: string;
  petType?: string;
  confirmed?: boolean;
};

export const categories = ["Collares y correas", "Camas y descanso", "Comederos", "Juguetes", "Ropa y bandanas", ...new Set(suppliedProducts.map((p) => p.category))];

export const products: Product[] = [
  { id: "collar-salvia", name: "Collar Salvia (ejemplo)", category: "Collares y correas", price: 18, description: "Producto de demostración. Collar de acabado suave con hebilla metálica, pensado para paseos diarios.", features: ["Ejemplo de característica", "Hebilla metálica", "Tallas S, M, L"], stock: "disponible", images: [collar, hero], featured: true },
  { id: "correa-salvia", name: "Correa Paseo (ejemplo)", category: "Collares y correas", price: 22, description: "Producto de demostración. Correa a juego con el collar Salvia.", features: ["Ejemplo de característica", "Mosquetón resistente"], stock: "pocas", images: [collar] },
  { id: "cama-nido", name: "Cama Nido (ejemplo)", category: "Camas y descanso", price: 45, description: "Producto de demostración. Cama redonda de textura suave para siestas largas.", features: ["Ejemplo de característica", "Cojín removible"], stock: "disponible", images: [bed], featured: true },
  { id: "comedero-terracota", name: "Set Comederos Terracota (ejemplo)", category: "Comederos", price: 28, description: "Producto de demostración. Set de dos comederos de cerámica.", features: ["Ejemplo de característica", "Incluye 2 unidades"], stock: "disponible", images: [bowl], featured: true },
  { id: "juguete-cuerda", name: "Juguete de Cuerda (ejemplo)", category: "Juguetes", price: 9, description: "Producto de demostración. Juguete de cuerda natural para jugar y morder.", features: ["Ejemplo de característica"], stock: "disponible", images: [bowl], featured: true },
  { id: "bandana-terracota", name: "Bandana Terracota (ejemplo)", category: "Ropa y bandanas", price: 12, description: "Producto de demostración. Bandana ligera para perros y gatos.", features: ["Ejemplo de característica", "Tela suave"], stock: "agotado", images: [hero] },
  ...suppliedProducts.map((p): Product => ({ id: p.productId, name: p.name, category: p.category,
    price: null, stock: "consultar", description: p.description, features: [], images: [p.image],
    articleSlug: p.slug, petType: p.petType, confirmed: true })),
];

export function canPurchase(p: Product): boolean { return p.price !== null && p.stock !== "consultar" && p.stock !== "agotado"; }

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const formatPrice = (n: number) => `$${n.toFixed(2)}`;
export const stockLabel = { disponible: "Disponible", pocas: "Últimas unidades", agotado: "Agotado", consultar: "Consultar disponibilidad" } as const;
