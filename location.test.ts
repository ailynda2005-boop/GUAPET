import { describe, expect, it } from "vitest";
import { getLocationLinks, guapetAddress } from "@/data/location";

describe("GUAPET location", () => {
  it("uses the address supplied by the owner without fabricated coordinates", () => {
    expect(guapetAddress).toBe("Av. Lizarzaburu y Calle A S/N, Riobamba, Chimborazo, Ecuador");
    const links = getLocationLinks("test-browser-key");
    expect(new URL(links.directionsUrl).searchParams.get("destination")).toBe(guapetAddress);
    const embed = new URL(links.embedUrl ?? "https://invalid.test");
    expect(embed.searchParams.get("q")).toBe(guapetAddress);
    expect(embed.searchParams.has("center")).toBe(false);
    expect(embed.searchParams.has("place_id")).toBe(false);
  });

  it("leaves the map pending when the browser key is unavailable", () => {
    expect(getLocationLinks().embedUrl).toBeNull();
    expect(new URL(getLocationLinks().directionsUrl).hostname).toBe("www.google.com");
  });
});