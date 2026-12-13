// Datos editables de GUAPET. Reemplazar los marcados como PENDIENTE por la información real.
export const site = {
  name: "GUAPET",
  slogan: "Pequeños detalles, grandes momentos",
  location: "Riobamba, Ecuador",
  email: "hola@guapet.ec", // PENDIENTE: confirmar correo real
  whatsapp: "593000000000", // PENDIENTE: número real en formato internacional sin "+"
  instagram: "https://instagram.com/guapet", // PENDIENTE: confirmar usuario real
  instagramHandle: "@guapet",
};
export const whatsappLink = (text = "Hola GUAPET, quisiera más información.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
