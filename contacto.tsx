import { createFileRoute } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadForm } from "@/components/site/LeadForm";
import { PageHeader } from "@/components/site/PageHeader";
import { site, whatsappLink } from "@/config/site";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto — GUAPET" },
      { name: "description", content: "Escríbenos por WhatsApp, Instagram o correo. GUAPET, Riobamba, Ecuador." },
      { property: "og:title", content: "Contacto — GUAPET" },
      { property: "og:description", content: "Ponte en contacto con GUAPET." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <PageHeader eyebrow="Contacto" title="Hablemos" text="¿Tienes dudas sobre un producto o tu pedido? Estamos para ayudarte." />
      <section className="container-site grid gap-12 py-16 md:grid-cols-2">
        <div className="space-y-6">
          <Button asChild variant="sage" size="lg"><a href={whatsappLink()} target="_blank" rel="noreferrer"><MessageCircle />Escríbenos por WhatsApp</a></Button>
          <ul className="space-y-4 text-cocoa/80">
            <li className="flex items-center gap-3"><MapPin className="size-5 text-terracotta" />{site.location}</li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-cocoa"><Mail className="size-5 text-terracotta" />{site.email}</a></li>
            <li><a href={site.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-cocoa"><Instagram className="size-5 text-terracotta" />{site.instagramHandle}</a></li>
          </ul>
        </div>
        <LeadForm kind="contacto" />
      </section>
    </>
  );
}
