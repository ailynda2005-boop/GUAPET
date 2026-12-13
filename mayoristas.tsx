import { createFileRoute } from "@tanstack/react-router";
import { Handshake, Package, Store, TrendingUp } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";

export const Route = createFileRoute("/mayoristas")({
  head: () => ({
    meta: [
      { title: "Mayoristas y distribuidores — GUAPET" },
      { name: "description", content: "Tiendas de mascotas y emprendimientos: comercializa los accesorios GUAPET en Ecuador." },
      { property: "og:title", content: "Haz crecer tu negocio junto a GUAPET" },
      { property: "og:description", content: "Solicita información para ser distribuidor GUAPET." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: B2B,
});

const benefits = [
  { i: Store, t: "Marca con identidad", d: "Accesorios con una estética cuidada que se distingue en tu vitrina." },
  { i: Package, t: "Catálogo en crecimiento", d: "Variedad de categorías para perros y gatos." },
  { i: Handshake, t: "Trato directo", d: "Comunicación cercana con el equipo GUAPET." },
  { i: TrendingUp, t: "Nuevas oportunidades", d: "Amplía la oferta de tu negocio con accesorios para mascotas." },
];

function B2B() {
  return (
    <>
      <section className="bg-section-soft text-foreground">
        <div className="container-site py-20 md:py-28 animate-fade-up">
          <p className="eyebrow">Mayoristas y distribuidores</p>
          <h1 className="mt-4 max-w-3xl text-4xl md:text-6xl">Haz crecer tu negocio junto a GUAPET</h1>
          <p className="mt-5 max-w-2xl text-muted-foreground">Invitamos a tiendas de mascotas, emprendimientos y negocios a comercializar nuestros accesorios. Déjanos tus datos y conversaremos sobre las condiciones comerciales.</p>
        </div>
      </section>
      <section className="container-site grid gap-6 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map(({ i: I, t, d }) => (
          <div key={t} className="rounded-2xl border border-border p-7">
            <I className="size-6 text-terracotta" /><h3 className="mt-4 text-xl">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
      <section className="container-site grid gap-12 md:grid-cols-2">
        <div>
          <p className="eyebrow">Solicitud</p>
          <h2 className="mt-2 text-4xl">Cuéntanos sobre tu negocio</h2>
          <p className="mt-4 text-cocoa/75">Las condiciones comerciales se comparten de forma personalizada con cada negocio interesado.</p>
        </div>
        <LeadForm kind="mayorista" />
      </section>
    </>
  );
}
