import { describe, expect, it } from "vitest";
import { articles, articleSources, sources } from "@/data/blog";

describe("Blog bibliography integrity", () => {
  it("resolves every article and section citation to a real source record", () => {
    for (const article of articles) {
      expect(articleSources(article).length).toBe(article.sourceIds.length);
      for (const section of article.sections) {
        for (const id of section.sourceIds) {
          expect(article.sourceIds).toContain(id);
          expect(sources.some((source) => source.id === id)).toBe(true);
        }
      }
    }
  });
  it("uses unique article addresses and HTTPS source links", () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(articles.length);
    for (const source of sources) expect(new URL(source.url).protocol).toBe("https:");
  });
});