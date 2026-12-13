import { describe, expect, it } from "vitest";
import { cartSubtotal } from "@/lib/cart";
describe("cart subtotal", () => {
  it("multiplies price by quantity", () => {
    expect(cartSubtotal([{ id: "collar-salvia", qty: 2 }, { id: "juguete-cuerda", qty: 1 }])).toBe(45);
  });
});
