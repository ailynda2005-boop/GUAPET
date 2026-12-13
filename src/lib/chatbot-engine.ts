import { site, whatsappLink } from "@/config/site";
import { articles } from "@/data/blog";
import { suppliedProducts } from "@/data/catalog-additions";
import { getLocationLinks, guapetAddress } from "@/data/location";
import {
  canPurchase,
  categories,
  formatPrice,
  getProduct,
  products,
  stockLabel,
  type Product,
} from "@/data/products";
import { cartSubtotal, type CartLine } from "@/lib/cart";

export type ChatAction =
  | {
      label: string;
      to: "/productos";
      search: { q?: string | undefined; c?: string | undefined };
      variant?: "primary" | "soft" | undefined;
    }
  | {
      label: string;
      to: "/referencias";
      search: { articulo?: string | undefined };
      variant?: "primary" | "soft" | undefined;
    }
  | {
      label: string;
      to: "/carrito" | "/nosotros" | "/mayoristas" | "/contacto" | "/blog";
      variant?: "primary" | "soft" | undefined;
    }
  | { label: string; href: string; external: true; variant?: "primary" | "soft" | undefined };

export type ChatResponse = {
  text: string;
  products?: Product[] | undefined;
  actions?: ChatAction[] | undefined;
  suggestions: string[];
  lastProductIds?: string[] | undefined;
};

export type ChatContextState = {
  lines: CartLine[];
  lastProductIds?: string[] | undefined;
};

const STOP_WORDS = new Set([
  "de",
  "la",
  "el",
  "los",
  "las",
  "un",
  "una",
  "unos",
  "unas",
  "para",
  "por",
  "con",
  "sin",
  "en",
  "y",
  "o",
  "a",
  "al",
  "del",
  "que",
  "como",
  "cual",
  "cuales",
  "cuanto",
  "cuesta",
  "vale",
  "tienen",
  "tienes",
  "hay",
  "quiero",
  "busco",
  "necesito",
  "info",
  "informacion",
  "sobre",
  "mi",
  "tu",
  "su",
  "me",
  "te",
  "se",
  "es",
  "son",
  "esta",
  "estan",
  "hola",
  "buenas",
  "dias",
  "tardes",
  "noches",
  "guapet",
  "gracias",
  "porfa",
  "favor",
]);

/** Normalize Spanish text by removing diacritics and punctuation for intent matching. */
export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(normalized: string): string[] {
  return normalized.split(" ").filter((token) => token.length >= 2 && !STOP_WORDS.has(token));
}

function hasAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term));
}

const SYNONYMS: Record<string, string[]> = {
  collar: ["collar", "collares", "identificacion", "placa"],
  correa: ["correa", "correas", "paseo", "pasear"],
  cama: ["cama", "camas", "descanso", "descansar", "siesta", "nido", "colchon"],
  comedero: ["comedero", "comederos", "plato", "platos", "alimentacion", "comer", "comida"],
  bebedero: ["bebedero", "bebederos", "hidratacion", "agua", "botella", "portatil"],
  juguete: ["juguete", "juguetes", "cuerda", "juego", "entretenimiento", "jugar"],
  mordedor: ["mordedor", "mordedores", "morder", "goma", "masticacion"],
  dispensador: [
    "dispensador",
    "dispensadores",
    "premio",
    "premios",
    "snack",
    "snacks",
    "interactivo",
  ],
  cepillo: ["cepillo", "cepillos", "cepillar", "aseo", "pelaje", "pelo", "higiene"],
  bandana: ["bandana", "bandanas", "ropa", "estilo", "panuelo"],
};

function expandTokens(tokens: string[]): string[] {
  const expanded = new Set(tokens);
  for (const token of tokens) {
    for (const [root, group] of Object.entries(SYNONYMS)) {
      if (
        group.some((word) => word === token || token.startsWith(root) || root.startsWith(token))
      ) {
        for (const word of group) expanded.add(word);
      }
    }
  }
  return [...expanded];
}

function scoreProduct(product: Product, expandedTokens: string[], rawNormalized: string): number {
  const haystack = normalizeText(
    `${product.name} ${product.category} ${product.description} ${product.features.join(" ")} ${product.petType ?? ""}`,
  );
  let score = 0;
  if (haystack.includes(rawNormalized) && rawNormalized.length > 3) score += 8;
  for (const token of expandedTokens) {
    if (normalizeText(product.name).includes(token)) score += 5;
    else if (normalizeText(product.category).includes(token)) score += 3;
    else if (haystack.includes(token)) score += 2;
  }
  if (product.confirmed && score > 0) score += 0.5;
  return score;
}

export function findMatchingProducts(query: string, limit = 4): Product[] {
  const norm = normalizeText(query);
  if (!norm) return [];
  const tokens = expandTokens(tokenize(norm));
  if (tokens.length === 0) return [];

  return products
    .map((product) => ({ product, score: scoreProduct(product, tokens, norm) }))
    .filter((entry) => entry.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.product);
}

function formatCartSummary(lines: CartLine[]): { summaryText: string; whatsappOrderUrl: string } {
  const validLines = lines
    .map((line) => ({ line, product: getProduct(line.id) }))
    .filter((item): item is { line: CartLine; product: Product } =>
      Boolean(item.product && item.product.price !== null),
    );

  if (validLines.length === 0) {
    return {
      summaryText: "Tu carrito está vacío en este momento.",
      whatsappOrderUrl: whatsappLink("Hola GUAPET, quisiera ayuda para hacer un pedido."),
    };
  }

  const bullets = validLines
    .map(
      ({ line, product }) =>
        `• ${line.qty} × ${product.name} (${formatPrice((product.price ?? 0) * line.qty)})`,
    )
    .join("\n");
  const total = formatPrice(cartSubtotal(lines));
  return {
    summaryText: `Actualmente tienes ${validLines.reduce((acc, i) => acc + i.line.qty, 0)} artículo(s) en tu carrito:\n${bullets}\nSubtotal: ${total}`,
    whatsappOrderUrl: whatsappLink(
      `Hola GUAPET, quiero hacer este pedido:\n${bullets}\nSubtotal: ${total}`,
    ),
  };
}

function buildProductDetailReply(
  matched: Product[],
  askedPrice: boolean,
  askedCare: boolean,
): ChatResponse {
  const primary = matched[0];
  if (!primary) {
    return {
      text: "No encontré productos con ese nombre, pero puedes explorar todo nuestro catálogo.",
      actions: [
        {
          label: "Ver catálogo",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "primary",
        },
      ],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }
  const supplied = suppliedProducts.find((item) => item.productId === primary.id);
  const priceNote =
    primary.price !== null
      ? `${formatPrice(primary.price)} (${stockLabel[primary.stock]})`
      : "Precio y disponibilidad por confirmar directamente con GUAPET";

  const lines: string[] = [];
  if (matched.length === 1) {
    lines.push(`**${primary.name}** (${primary.category}) — ${priceNote}.`);
    lines.push(primary.description);
    if (primary.petType) lines.push(`Recomendado para: ${primary.petType}.`);
  } else {
    lines.push(`Encontré estas opciones relacionadas en el catálogo de GUAPET:`);
    for (const item of matched) {
      const itemPrice = item.price !== null ? formatPrice(item.price) : "Consultar precio";
      lines.push(`• **${item.name}** — ${itemPrice} · ${stockLabel[item.stock]}`);
    }
  }

  if (askedPrice && matched.some((item) => item.price === null)) {
    lines.push(
      "Las fichas oficiales nuevas aún tienen precio y existencias por confirmar con la tienda antes de comprar.",
    );
  }

  if (askedCare && supplied && supplied.care.length > 0) {
    lines.push(
      `Recomendaciones de cuidado:\n${supplied.care
        .slice(0, 2)
        .map((c) => `• ${c}`)
        .join("\n")}`,
    );
  }

  const actions: ChatAction[] = [
    {
      label: "Ver en catálogo",
      to: "/productos",
      search: { q: primary.name.replace(" (ejemplo)", ""), c: undefined },
      variant: "soft",
    },
  ];
  if (primary.articleSlug) {
    actions.push({ label: "Leer guía en el blog", to: "/blog", variant: "soft" });
  }
  actions.push({
    label: "Consultar por WhatsApp",
    href: whatsappLink(`Hola GUAPET, quisiera consultar por ${primary.name}.`),
    external: true,
    variant: "primary",
  });

  return {
    text: lines.join("\n\n"),
    products: matched,
    actions,
    suggestions: [
      canPurchase(primary) ? "¿Cómo hago un pedido?" : "Ver productos con precio",
      "Ver todos los productos",
      "¿Dónde están ubicados?",
    ],
    lastProductIds: matched.map((item) => item.id),
  };
}

export const DEFAULT_SUGGESTIONS = [
  "Ver productos y categorías",
  "Consultar precios",
  "¿Cómo hacer un pedido?",
  "Mayoristas y servicios",
  "Ubicación y contacto",
];

export const WELCOME_MESSAGE =
  "¡Hola! Soy el asistente de **GUAPET** en Riobamba. Puedo ayudarte con consultas sobre productos para perros y gatos, precios, tu carrito y pedidos, venta al por mayor, ubicación y guías de cuidado. ¿Qué estás buscando hoy?";

/** Generate a grounded, helpful Spanish response for GUAPET visitors. */
export function generateBotReply(rawMessage: string, context: ChatContextState): ChatResponse {
  const norm = normalizeText(rawMessage);
  if (!norm) {
    return {
      text: "Cuéntame qué buscas para tu mascota o en qué puedo ayudarte sobre GUAPET.",
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  const askedPrice = hasAny(norm, [
    "precio",
    "precios",
    "cuesta",
    "cuestan",
    "valor",
    "vale",
    "barato",
    "economico",
    "costo",
    "tarifa",
  ]);
  const askedOrder = hasAny(norm, [
    "pedido",
    "pedidos",
    "comprar",
    "compra",
    "carrito",
    "pagar",
    "pago",
    "envio",
    "envios",
    "entrega",
    "domicilio",
    "orden",
  ]);
  const askedWholesale = hasAny(norm, [
    "mayorista",
    "mayoristas",
    "distribuidor",
    "distribuidores",
    "negocio",
    "tienda",
    "emprendimiento",
    "por mayor",
    "b2b",
  ]);
  const askedLocation = hasAny(norm, [
    "ubicacion",
    "ubicados",
    "direccion",
    "donde quedan",
    "donde estan",
    "mapa",
    "llegar",
    "riobamba",
    "tienda fisica",
    "horario",
  ]);
  const askedContact = hasAny(norm, [
    "contacto",
    "contactar",
    "whatsapp",
    "correo",
    "email",
    "instagram",
    "telefono",
    "atencion",
    "hablar",
    "servicio",
    "servicios",
  ]);
  const askedBlog = hasAny(norm, [
    "blog",
    "articulo",
    "articulos",
    "guia",
    "consejo",
    "consejos",
    "cuidado",
    "cuidados",
    "referencia",
    "referencias",
    "fuente",
  ]);
  const askedDogs = hasAny(norm, ["perro", "perros", "cachorro", "cachorros", "canino"]);
  const askedCats = hasAny(norm, ["gato", "gatos", "gatito", "felino", "arenero"]);
  const askedCatalog = hasAny(norm, [
    "producto",
    "productos",
    "catalogo",
    "categoria",
    "categorias",
    "tienen",
    "venden",
    "accesorio",
    "accesorios",
    "ofertas",
  ]);
  const isGreeting =
    /^(hola|buenos dias|buenas tardes|buenas noches|buenas|hey|que tal|saludos)(\s|$)/.test(norm);
  const isThanks = hasAny(norm, [
    "gracias",
    "muchas gracias",
    "perfecto",
    "genial",
    "listo",
    "excelente",
    "ok",
  ]);

  const matchedProducts = findMatchingProducts(rawMessage, 4);

  // Follow-up price or care question referencing the previous product(s)
  if (matchedProducts.length === 0 && (askedPrice || askedBlog) && context.lastProductIds?.length) {
    const previous = context.lastProductIds
      .map((id) => getProduct(id))
      .filter((p): p is Product => Boolean(p));
    if (previous.length > 0 && askedPrice) {
      return buildProductDetailReply(previous, true, askedBlog);
    }
  }

  // Specific product inquiry
  if (matchedProducts.length > 0 && !askedOrder && !askedWholesale) {
    return buildProductDetailReply(
      matchedProducts,
      askedPrice,
      askedBlog || norm.includes("cuidado"),
    );
  }

  // Greeting without specific question
  if (
    isGreeting &&
    !askedPrice &&
    !askedOrder &&
    !askedCatalog &&
    !askedWholesale &&
    !askedLocation &&
    !askedContact
  ) {
    return {
      text: "¡Hola! Qué gusto saludarte. Estoy aquí para ayudarte a encontrar accesorios para tu perro o gato, revisar precios, armar tu pedido o resolver dudas sobre GUAPET.",
      actions: [
        {
          label: "Explorar catálogo",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "primary",
        },
        { label: "Ver mi carrito", to: "/carrito", variant: "soft" },
      ],
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  // Order, cart, shipping and payment inquiry
  if (askedOrder) {
    const { summaryText, whatsappOrderUrl } = formatCartSummary(context.lines);
    const firstMatched = matchedProducts[0];
    const intro = firstMatched
      ? `Sobre **${firstMatched.name}**: ${canPurchase(firstMatched) && firstMatched.price !== null ? `tiene un precio de ${formatPrice(firstMatched.price)} y puedes agregarlo directo al carrito.` : "su precio y disponibilidad se confirman antes de comprar."}\n\n`
      : "";
    return {
      text: `${intro}**Cómo hacer un pedido en GUAPET:**\n1. Elige tus accesorios en el catálogo y agrégalos al carrito (en los artículos con precio confirmado).\n2. Revisa cantidades y subtotal en la página del carrito.\n3. Confirma tu pedido directamente por **WhatsApp**, donde coordinamos envío y entrega (el envío automático y el pago en línea se habilitarán próximamente).\n\n${summaryText}`,
      products: matchedProducts.length > 0 ? matchedProducts : undefined,
      actions: [
        { label: "Ir al carrito", to: "/carrito", variant: "primary" },
        {
          label: "Confirmar por WhatsApp",
          href: whatsappOrderUrl,
          external: true,
          variant: "soft",
        },
        {
          label: "Ver catálogo",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "soft",
        },
      ],
      suggestions: ["Consultar precios", "Ver productos y categorías", "¿Dónde están ubicados?"],
    };
  }

  // Prices inquiry across catalog
  if (askedPrice) {
    const priced = products.filter((p) => p.price !== null);
    const listText = priced
      .map((p) => `• **${p.name}**: ${formatPrice(p.price!)} (${stockLabel[p.stock]})`)
      .join("\n");
    return {
      text: `Estos son los precios publicados actualmente en los productos de demostración (entre ${formatPrice(Math.min(...priced.map((p) => p.price!)))} y ${formatPrice(Math.max(...priced.map((p) => p.price!)))}):\n${listText}\n\nAdemás, contamos con **10 fichas reales de accesorios** (como Bebedero portátil, Cepillo de aseo, Mordedor de goma y Dispensador de premios) marcadas como *Consultar disponibilidad* para confirmar su precio exacto con GUAPET antes de comprar.`,
      products: priced.slice(0, 4),
      actions: [
        {
          label: "Ver todo el catálogo",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "primary",
        },
        {
          label: "Consultar precio por WhatsApp",
          href: whatsappLink("Hola GUAPET, quisiera consultar precios y disponibilidad."),
          external: true,
          variant: "soft",
        },
      ],
      suggestions: [
        "¿Cómo hacer un pedido?",
        "Ver productos para gatos",
        "Ver productos para perros",
      ],
    };
  }

  // Wholesale / B2B services
  if (askedWholesale) {
    return {
      text: "**Servicio para Mayoristas y Distribuidores GUAPET:**\nInvitamos a tiendas de mascotas y emprendimientos en Ecuador a comercializar nuestros accesorios con trato directo y catálogo en crecimiento. Las condiciones comerciales se comparten de forma personalizada según tu negocio. Puedes llenar la solicitud en la sección Mayoristas o escribirnos directo.",
      actions: [
        { label: "Ir a Mayoristas", to: "/mayoristas", variant: "primary" },
        {
          label: "Hablar por WhatsApp",
          href: whatsappLink(
            "Hola GUAPET, me interesa información para ser distribuidor mayorista.",
          ),
          external: true,
          variant: "soft",
        },
      ],
      suggestions: ["Ver productos y categorías", "Ubicación y contacto", "¿Cómo hacer un pedido?"],
    };
  }

  // Location & store visit
  if (askedLocation) {
    const { directionsUrl } = getLocationLinks();
    return {
      text: `**Encuéntranos en ${site.location}:**\nDirección: **${guapetAddress}**.\nPuedes visitar la sección Nosotros para ver el bloque de ubicación y abrir la ruta directa en Google Maps.`,
      actions: [
        {
          label: "Cómo llegar (Google Maps)",
          href: directionsUrl,
          external: true,
          variant: "primary",
        },
        { label: "Ir a Nosotros", to: "/nosotros", variant: "soft" },
      ],
      suggestions: ["Contacto y WhatsApp", "Ver productos y categorías", "¿Cómo hacer un pedido?"],
    };
  }

  // Services & customer support / contact
  if (askedContact) {
    return {
      text: `**Servicios y atención GUAPET:**\n• **Asesoría personalizada** sobre accesorios, tallas y disponibilidad.\n• **Pedidos directos** desde el carrito hacia WhatsApp.\n• **Atención a mayoristas y tiendas** en Ecuador.\n• **Guías educativas** en nuestro Blog con 20 artículos respaldados por fuentes veterinarias.\n\nCanales de contacto:\n• Ubicación: ${site.location}\n• Correo: ${site.email}\n• Instagram: ${site.instagramHandle}`,
      actions: [
        {
          label: "Escribir por WhatsApp",
          href: whatsappLink(),
          external: true,
          variant: "primary",
        },
        { label: "Ir a Contacto", to: "/contacto", variant: "soft" },
        { label: "Explorar Mayoristas", to: "/mayoristas", variant: "soft" },
      ],
      suggestions: [
        "¿Dónde están ubicados?",
        "Mayoristas y servicios",
        "Ver productos y categorías",
      ],
    };
  }

  // Species filter (cats / dogs)
  if (askedCats || askedDogs) {
    const speciesWord = askedCats && !askedDogs ? "gato" : "perro";
    const filtered = products
      .filter((p) => {
        const text = normalizeText(`${p.name} ${p.description} ${p.petType ?? ""}`);
        return askedCats && !askedDogs
          ? text.includes("gato") ||
              p.category.includes("Descanso") ||
              p.category.includes("Aliment")
          : text.includes("perro") ||
              p.category.includes("Paseo") ||
              p.category.includes("Juguetes");
      })
      .slice(0, 4);

    return {
      text: `Aquí tienes accesorios ideales para ${speciesWord}s en GUAPET. Puedes abrir cualquiera para ver detalles, guía de uso y disponibilidad:`,
      products: filtered,
      actions: [
        {
          label: "Ver catálogo completo",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "primary",
        },
        { label: "Leer guías en el Blog", to: "/blog", variant: "soft" },
      ],
      suggestions: ["Consultar precios", "¿Cómo hacer un pedido?", "Ir al Blog GUAPET"],
      lastProductIds: filtered.map((p) => p.id),
    };
  }

  // Blog / care guides / references
  if (askedBlog) {
    const sampleTopics = articles
      .slice(0, 4)
      .map((a) => `• ${a.title}`)
      .join("\n");
    return {
      text: `En el **Blog GUAPET** tenemos **${articles.length} artículos** sobre alimentación, paseos, juego, descanso e higiene (con renders 3D y fuentes veterinarias en formato APA 7), por ejemplo:\n${sampleTopics}`,
      actions: [
        { label: "Ir al Blog", to: "/blog", variant: "primary" },
        {
          label: "Ver Referencias",
          to: "/referencias",
          search: { articulo: undefined },
          variant: "soft",
        },
      ],
      suggestions: ["Ver productos y categorías", "Consultar precios", "Ubicación y contacto"],
    };
  }

  // General catalog / categories overview
  if (askedCatalog) {
    const featured = products.filter((p) => p.featured).slice(0, 4);
    return {
      text: `Contamos con **${products.length} accesorios** organizados en categorías como: ${categories.slice(0, 6).join(", ")} y más.\nEstos son algunos de los favoritos de la casa:`,
      products: featured,
      actions: [
        {
          label: "Explorar todos los productos",
          to: "/productos",
          search: { q: undefined, c: undefined },
          variant: "primary",
        },
      ],
      suggestions: ["Consultar precios", "Ver productos para gatos", "¿Cómo hacer un pedido?"],
      lastProductIds: featured.map((p) => p.id),
    };
  }

  if (isThanks) {
    return {
      text: "¡Con mucho gusto! En GUAPET estamos felices de ayudarte a consentir a tu mascota. Si necesitas algo más, pregúntame cuando quieras.",
      suggestions: ["Ver productos y categorías", "Ir a mi carrito", "Contactar por WhatsApp"],
    };
  }

  return {
    text: "Puedo ayudarte con **productos** (collares, correas, camas, comederos, bebederos, juguetes, cepillos, bandanas), **precios**, **pedidos y carrito**, **mayoristas**, **ubicación en Riobamba** o **contacto**. ¿Sobre cuál de estos temas te gustaría consultar?",
    actions: [
      {
        label: "Ver catálogo",
        to: "/productos",
        search: { q: undefined, c: undefined },
        variant: "soft",
      },
      {
        label: "Escribir por WhatsApp",
        href: whatsappLink(`Hola GUAPET, tengo una consulta: ${rawMessage}`),
        external: true,
        variant: "soft",
      },
    ],
    suggestions: DEFAULT_SUGGESTIONS,
  };
}
