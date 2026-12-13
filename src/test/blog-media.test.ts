import { describe, expect, it } from "vitest";
import { articles } from "@/data/blog";
import { getProductMedia } from "@/data/blog-media";

describe("Article product media", () => {
  it("provides two distinct renders for every article", () => {
    for (const article of articles.filter((article) => !article.suppliedImage)) {
      const media = getProductMedia(article.slug);
      expect(media?.renders).toHaveLength(2);
      expect(new Set(media?.renders).size).toBe(2);
    }
  });
  it("provides two honest video slots and limits available clips to 10–20 seconds", () => {
    for (const article of articles.filter((article) => !article.suppliedImage)) {
      const media = getProductMedia(article.slug);
      expect(media?.videos).toHaveLength(2);
      for (const video of media?.videos ?? []) {
        if (video.src) {
          expect(video.durationSeconds).toBeGreaterThanOrEqual(10);
          expect(video.durationSeconds).toBeLessThanOrEqual(20);
        } else expect(video.durationSeconds).toBeUndefined();
      }
    }
  });
});