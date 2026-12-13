import { describe, expect, it } from "vitest";
import { findMatchingProducts, generateBotReply } from "@/lib/chatbot-engine";

describe("GUAPET chatbot engine", () => {
  it("finds products matching Spanish queries with accents or synonyms", () => {
    const collarMatches = findMatchingProducts("Busco un collar para mi perro");
    expect(collarMatches.some((p) => p.id.includes("collar-salvia"))).toBe(true);

    const waterMatches = findMatchingProducts("bebedero portátil para agua");
    expect(waterMatches.some((p) => p.id === "guapet-bebedero-portatil")).toBe(true);
  });

  it("answers price questions truthfully without inventing unconfirmed prices", () => {
    const generalPrices = generateBotReply("¿Cuáles son los precios?", { lines: [] });
    expect(generalPrices.text).toContain("$18.00");
    expect(generalPrices.text).toContain("$45.00");
    expect(generalPrices.text).toContain("Consultar disponibilidad");

    const specificReal = generateBotReply("¿Cuánto cuesta el cepillo de aseo?", { lines: [] });
    expect(specificReal.text).toContain("Cepillo de aseo");
    expect(specificReal.text).toContain("confirmar");
  });

  it("summarizes the active cart and order instructions", () => {
    const reply = generateBotReply("¿Cómo hago mi pedido?", {
      lines: [
        { id: "collar-salvia", qty: 2 },
        { id: "juguete-cuerda", qty: 1 },
      ],
    });
    expect(reply.text).toContain("3 artículo(s)");
    expect(reply.text).toContain("$45.00");
    expect(reply.actions?.some((a) => "to" in a && a.to === "/carrito")).toBe(true);
  });

  it("answers wholesale, location and services questions", () => {
    const wholesale = generateBotReply("Quiero vender sus productos como mayorista", { lines: [] });
    expect(wholesale.actions?.some((a) => "to" in a && a.to === "/mayoristas")).toBe(true);

    const location = generateBotReply("¿Dónde están ubicados en Riobamba?", { lines: [] });
    expect(location.text).toContain("Av. Lizarzaburu y Calle A S/N");

    const services = generateBotReply("¿Qué servicios ofrecen y cómo los contacto?", { lines: [] });
    expect(services.text).toContain("hola@guapet.ec");
  });

  it("resolves follow-up price questions from lastProductIds", () => {
    const followUp = generateBotReply("¿Cuánto vale?", {
      lines: [],
      lastProductIds: ["cama-nido"],
    });
    expect(followUp.text).toContain("Cama Nido");
    expect(followUp.text).toContain("$45.00");
  });
});
