import { useEffect, useState } from "react";
import { MapPin, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLocationLinks, guapetAddress } from "@/data/location";

export function StoreLocation() {
  const [canLoadMap, setCanLoadMap] = useState(false);
  const { embedUrl, directionsUrl } = getLocationLinks(
    import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"],
  );

  useEffect(() => {
    // The managed browser key does not authorize the local agent sandbox.
    setCanLoadMap(!["localhost", "127.0.0.1", "::1", "[::1]"].includes(window.location.hostname));
  }, []);

  return (
    <section aria-labelledby="store-location-title" className="bg-section-soft py-16 md:py-20">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-12">
        <div>
          <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-primary/30 text-foreground">
            <MapPin className="size-6" aria-hidden="true" />
          </span>
          <h2 id="store-location-title" className="text-3xl md:text-4xl">Encuéntranos</h2>
          <p className="mt-4 text-muted-foreground">Te invitamos a visitar GUAPET y conocer nuestros accesorios para mascotas. ¡Nos encantará recibirte!</p>
          <address className="mt-6 text-base not-italic leading-relaxed">{guapetAddress}</address>
          <Button asChild size="lg" className="mt-6 rounded-full">
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation className="size-4" aria-hidden="true" />Cómo llegar
            </a>
          </Button>
        </div>
        <div className="h-[340px] overflow-hidden rounded-2xl border border-border bg-background shadow-soft md:h-[420px]">
          {embedUrl && canLoadMap ? (
            <iframe
              title="Ubicación de GUAPET en Google Maps"
              src={embedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-muted-foreground" role="status">
              <MapPin className="size-8" aria-hidden="true" />
              <p>{embedUrl ? "Mapa no disponible en este entorno." : "Configuración del mapa pendiente."}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}