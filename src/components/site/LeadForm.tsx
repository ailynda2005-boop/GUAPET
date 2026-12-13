import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { whatsappLink } from "@/config/site";

const base = {
  nombre: z.string().trim().min(2, "Ingresa tu nombre").max(100),
  email: z.string().trim().email("Correo no válido").max(255),
  telefono: z.string().trim().regex(/^[0-9+\s-]{7,20}$/, "Teléfono no válido"),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más (mín. 10 caracteres)").max(1000),
};
const contactSchema = z.object(base);
const b2bSchema = z.object({ ...base, negocio: z.string().trim().min(2, "Ingresa el nombre del negocio").max(120) });

type Field = { name: string; label: string; type?: string; textarea?: boolean };

export function LeadForm({ kind }: { kind: "contacto" | "mayorista" }) {
  const b2b = kind === "mayorista";
  const fields: Field[] = [
    { name: "nombre", label: "Nombre" },
    ...(b2b ? [{ name: "negocio", label: "Nombre del negocio" }] : []),
    { name: "email", label: "Correo electrónico", type: "email" },
    { name: "telefono", label: "Teléfono", type: "tel" },
    { name: "mensaje", label: "Mensaje", textarea: true },
  ];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = (b2b ? b2bSchema : contactSchema).safeParse(data);
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      toast.error("Revisa los campos marcados");
      return;
    }
    setErrors({});
    const d = r.data as { nombre: string; email: string; telefono: string; mensaje: string; negocio?: string };
    // TODO: conectar con la base de datos de solicitudes. Por ahora se envía por WhatsApp.
    const text = `${b2b ? "Solicitud de distribuidor" : "Mensaje de contacto"}\nNombre: ${d.nombre}${b2b ? `\nNegocio: ${d.negocio}` : ""}\nCorreo: ${d.email}\nTeléfono: ${d.telefono}\n\n${d.mensaje}`;
    setSent(whatsappLink(text));
    e.currentTarget.reset();
    toast.success("¡Datos listos! Envíalos por WhatsApp para completar tu solicitud.");
  };

  if (sent)
    return (
      <div className="rounded-2xl bg-card p-8 text-center shadow-soft animate-fade-up">
        <h3 className="text-2xl">Gracias por escribirnos</h3>
        <p className="mt-2 text-sm text-muted-foreground">El envío automático aún no está conectado. Pulsa el botón para enviarnos tu mensaje por WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button asChild variant="terracotta"><a href={sent} target="_blank" rel="noreferrer">Enviar por WhatsApp</a></Button>
          <Button variant="soft" onClick={() => setSent(null)}>Nuevo mensaje</Button>
        </div>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-2xl bg-card p-6 shadow-soft md:p-8">
      {fields.map((f) => (
        <label key={f.name} className="grid gap-1.5 text-sm">
          <span className="font-medium">{f.label}</span>
          {f.textarea ? (
            <textarea name={f.name} rows={4} className="rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          ) : (
            <input name={f.name} type={f.type ?? "text"} className="rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          )}
          {errors[f.name] && <span className="text-xs text-destructive">{errors[f.name]}</span>}
        </label>
      ))}
      <Button type="submit" variant={b2b ? "default" : "terracotta"} size="lg" className="mt-2">
        {b2b ? "Quiero ser distribuidor" : "Enviar mensaje"}
      </Button>
    </form>
  );
}
