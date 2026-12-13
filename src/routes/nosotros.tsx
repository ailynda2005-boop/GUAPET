import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { StoreLocation } from "@/components/site/StoreLocation";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros — GUAPET" },
      { name: "description", content: "Conoce GUAPET, marca de accesorios para mascotas de Riobamba, Ecuador." },
      { property: "og:title", content: "Nosotros — GUAPET" },
      { property: "og:description", content: "Historia, misión, visión y valores de GUAPET." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

// Contenido editable: ajustar con la historia real de GUAPET.
const blocks = [
  { t: "Misión", d: "Ofrecer accesorios para mascotas que combinen estilo, comodidad y calidad, acompañando a las familias en sus momentos cotidianos." },
  { t: "Visión", d: "Ser una marca de referencia en accesorios para mascotas en Ecuador, reconocida por su cercanía y su identidad propia." },
  { t: "Propuesta de valor", d: "Una selección cuidada de accesorios, una compra sencilla y atención cercana para personas y negocios." },
];
const values = ["Amor por las mascotas", "Cercanía", "Calidad", "Estilo", "Confianza"];

function About() {
  return (
    <>
      <PageHeader eyebrow="Nosotros" title="Pequeños detalles que acompañan grandes momentos" />
      <section className="container-site grid items-center gap-12 py-20 md:grid-cols-2">
        <div>
          <p className="eyebrow">Nuestra historia</p>
          <h2 className="mt-2 text-4xl">Una marca nacida en Riobamba</h2>
          <p className="mt-5 text-cocoa/75">GUAPET es una empresa ecuatoriana dedicada a la comercialización de accesorios para mascotas. Creemos que los detalles de cada día —un paseo, una siesta, una comida— merecen accesorios bonitos, cómodos y de calidad.</p>
          <p className="mt-4 text-sm italic text-muted-foreground">[Espacio editable: añade aquí la historia real de la marca.]</p>
        </div>
        <img src={hero} alt="Mascotas descansando" loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
      </section>
      <section className="bg-beige/50 py-20">
        <div className="container-site grid gap-6 md:grid-cols-3">
          {blocks.map((b) => (
            <div key={b.t} className="rounded-2xl bg-card p-8 shadow-soft">
              <h3 className="text-2xl text-terracotta">{b.t}</h3>
              <p className="mt-3 text-cocoa/75">{b.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-site py-20 text-center">
        <p className="eyebrow">Valores</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {values.map((v) => <span key={v} className="rounded-full bg-sage/40 px-6 py-3 font-display text-lg">{v}</span>)}
        </div>
        <Button asChild size="lg" className="mt-12"><Link to="/productos" search={{ q: undefined, c: undefined }}>Explorar productos</Link></Button>
      </section>
      <StoreLocation />
    </>
  );
}
