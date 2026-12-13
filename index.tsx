import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Heart,
  Instagram,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  PawPrint,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/site/ProductCard";
import { categories, products } from "@/data/products";
import { site, whatsappLink } from "@/config/site";
import hero from "@/assets/hero.jpg";
import collar from "@/assets/p-collar.jpg";
import bed from "@/assets/p-bed.jpg";
import bowl from "@/assets/p-bowl.jpg";
import friends from "@/assets/guapet-friends.png";
import toy from "@/assets/blog-pelota-premios.jpg";
import bandana from "@/assets/blog-collar.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GUAPET — Pequeños detalles, grandes momentos" },
      {
        name: "description",
        content:
          "Accesorios para perros y gatos en Riobamba, Ecuador. Collares, camas, comederos y más.",
      },
      { property: "og:title", content: "GUAPET — Pequeños detalles, grandes momentos" },
      {
        property: "og:description",
        content: "Accesorios pensados para consentir y acompañar a tus mascotas.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const catImg = [collar, bed, bowl, toy, bandana];

function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <img
          src={hero}
          alt="Perro y gato con accesorios GUAPET"
          width={1920}
          height={1088}
          className="absolute inset-0 size-full object-cover object-right"
        />
        <div className="absolute inset-0 bg-background/65 md:bg-background/20" />
        <div className="container-site relative flex min-h-[min(76vh,680px)] items-center py-16">
          <div className="max-w-xl animate-fade-up">
            <p className="eyebrow">Accesorios para mascotas · Riobamba</p>
            <h1 className="mt-4 text-6xl leading-none md:text-8xl">GUAPET</h1>
            <p className="mt-4 font-display text-3xl font-medium leading-tight text-forest md:text-4xl">
              Pequeños detalles,
              <br />
              grandes momentos.
            </p>
            <p className="mt-5 max-w-md text-lg font-semibold text-cocoa">
              Accesorios pensados para consentir, acompañar y hacer más felices a tus mascotas.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/productos" search={{ q: undefined, c: undefined }}>
                  Explorar productos
                </Link>
              </Button>
              <Button asChild size="lg" variant="soft">
                <Link to="/nosotros">Conoce GUAPET</Link>
              </Button>
            </div>
          </div>
          <img
            src={friends}
            alt=""
            width={1024}
            height={1024}
            className="absolute bottom-5 right-6 hidden size-36 object-contain md:block"
          />
        </div>
      </section>

      <div className="bg-aqua/30 py-4 text-foreground">
        <div className="container-site flex flex-wrap items-center justify-center gap-x-10 gap-y-3 font-display text-lg">
          <span className="flex items-center gap-2">
            <PawPrint className="size-5" />
            Estilo para sus aventuras
          </span>
          <span className="flex items-center gap-2">
            <Heart className="size-5" />
            Amor en cada detalle
          </span>
          <span className="flex items-center gap-2">
            <Sparkles className="size-5" />
            Momentos más felices
          </span>
        </div>
      </div>

      <section className="container-site py-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Categorías</p>
            <h2 className="mt-2 text-4xl">Encuentra lo que buscas</h2>
          </div>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {categories.map((c, i) => {
            const categoryImage =
              catImg[i] ?? products.find((p) => p.category === c)?.images[0] ?? collar;
            return (
              <Link
                key={c}
                to="/productos"
                search={{ c, q: undefined }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-beige"
              >
                <img
                  src={categoryImage}
                  alt={c}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa/70 to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 font-display text-lg text-ivory">
                  {c}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-section-soft py-20">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Populares</p>
              <h2 className="mt-2 text-4xl">Favoritos de la casa</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Productos de demostración, listos para reemplazar por el catálogo real.
              </p>
            </div>
            <Button asChild variant="soft">
              <Link to="/productos" search={{ q: undefined, c: undefined }}>
                Ver todo
              </Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter((p) => p.featured)
              .map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
          </div>
        </div>
      </section>

      <section className="container-site py-24">
        <p className="eyebrow text-center">Por qué GUAPET</p>
        <h2 className="mt-2 text-center text-4xl">Comprar debería sentirse así de fácil</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-4">
          {[
            {
              i: Search,
              t: "Encuentra rápido",
              d: "Catálogo organizado por categorías y buscador.",
            },
            {
              i: Sparkles,
              t: "Estilo y comodidad",
              d: "Accesorios elegidos para el día a día de tu mascota.",
            },
            {
              i: ShoppingBag,
              t: "Compra sencilla",
              d: "Agrega al carrito y revisa tu pedido en segundos.",
            },
            {
              i: MessageCircle,
              t: "Atención cercana",
              d: "Escríbenos por WhatsApp cuando lo necesites.",
            },
          ].map(({ i: I, t, d }) => (
            <div key={t} className="border-t-2 border-secondary/50 p-5">
              <I className="size-10 rounded-full bg-primary/25 p-2 text-foreground" />
              <h3 className="mt-5 text-xl">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-site grid items-center gap-12 py-12 md:grid-cols-2">
        <img
          src={bed}
          alt="Gato descansando en cama"
          loading="lazy"
          className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
        />
        <div>
          <p className="eyebrow">La marca</p>
          <h2 className="mt-2 text-4xl md:text-5xl">Hecha con amor por las mascotas</h2>
          <p className="mt-5 text-cocoa/75">
            GUAPET nace en Riobamba para acompañar los momentos cotidianos de perros, gatos y sus
            familias con accesorios que combinan estilo, comodidad y calidad.
          </p>
          <Button asChild variant="sage" size="lg" className="mt-8">
            <Link to="/nosotros">
              <Heart />
              Nuestra historia
            </Link>
          </Button>
        </div>
      </section>

      <section className="mt-16 bg-aqua/25 py-16 text-foreground">
        <div className="container-site grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow">Para negocios</p>
            <h2 className="mt-3 text-4xl md:text-5xl">Haz crecer tu negocio junto a GUAPET</h2>
            <p className="mt-4 max-w-lg text-muted-foreground">
              ¿Tienes una tienda de mascotas o un emprendimiento? Conversemos sobre cómo llevar
              nuestros accesorios a tus clientes.
            </p>
          </div>
          <div className="flex items-end md:justify-end">
            <Button asChild variant="sage" size="lg">
              <Link to="/mayoristas">
                <Store />
                Quiero ser distribuidor
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="container-site text-center">
        <Instagram className="mx-auto size-7 text-terracotta" />
        <h2 className="mt-4 text-4xl">Síguenos en Instagram</h2>
        <p className="mt-2 text-muted-foreground">
          Novedades, ideas y momentos con mascotas en {site.instagramHandle}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild variant="terracotta" size="lg">
            <a href={site.instagram} target="_blank" rel="noreferrer">
              Seguir a GUAPET
            </a>
          </Button>
          <Button asChild variant="soft" size="lg">
            <a href={whatsappLink()} target="_blank" rel="noreferrer">
              Escríbenos por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </>
  );
}
