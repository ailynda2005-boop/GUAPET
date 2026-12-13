import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/config/site";
import friends from "@/assets/guapet-friends.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-section-soft text-foreground">
      <div className="container-site grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-5"><img src={friends} alt="" loading="lazy" width={1024} height={1024} className="size-24 object-contain" /><p className="font-display text-4xl font-semibold text-foreground">GUAPET</p></div>
          <p className="mt-3 max-w-sm text-muted-foreground">«{site.slogan}». Accesorios para mascotas desde {site.location}.</p>
        </div>
        <div className="space-y-2 text-sm text-foreground">
          <p className="eyebrow">Explora</p>
          <Link to="/productos" className="block hover:underline">Productos</Link>
          <Link to="/nosotros" className="block hover:underline">Nosotros</Link>
          <Link to="/mayoristas" className="block hover:underline">Mayoristas</Link>
          <Link to="/contacto" className="block hover:underline">Contacto</Link>
          <Link to="/blog" className="block hover:underline">Blog</Link>
          <Link to="/referencias" search={{ articulo: undefined }} className="block hover:underline">Referencias</Link>
        </div>
        <div className="space-y-3 text-sm text-foreground">
          <p className="eyebrow">Contacto</p>
          <p className="flex items-center gap-2"><MapPin className="size-4" />{site.location}</p>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 hover:underline"><Mail className="size-4" />{site.email}</a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline"><MessageCircle className="size-4" />WhatsApp</a>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline"><Instagram className="size-4" />{site.instagramHandle}</a>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} GUAPET · Riobamba, Ecuador</div>
    </footer>
  );
}
