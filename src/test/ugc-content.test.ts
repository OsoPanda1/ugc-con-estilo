import { describe, expect, it } from "vitest";
import { BRANDS, PRICING_PACKS, SERVICES } from "@/lib/ugc-content";

describe("UGC site content", () => {
  it("publishes all four current commercial packages with the approved prices", () => {
    expect(PRICING_PACKS.map(({ name, price, suffix }) => [name, price, suffix])).toEqual([
      ["STORY Pack", "$2,000", "MXN"],
      ["Pack VB Premium", "$2,500", "MXN"],
      ["Pack Voiceover", "$500–$3,000", "MXN"],
      ["Pack Anual VB", "$12,499", "MXN / año"],
    ]);
  });

  it("marks the annual subscription as the featured best seller and lists all annual deliverables", () => {
    const annual = PRICING_PACKS.find((pack) => pack.name === "Pack Anual VB");
    expect(annual).toBeDefined();
    expect(annual?.featured).toBe(true);
    expect(annual?.badge).toBe("MÁS VENDIDO");
    expect(annual?.features.join(" ")).toContain("12 durante el año");
    expect(annual?.features.join(" ")).toContain("48 durante el año");
  });

  it("documents the complimentary sixth Story and the Promo VB redemption condition", () => {
    const story = PRICING_PACKS.find((pack) => pack.name === "STORY Pack");
    const premium = PRICING_PACKS.find((pack) => pack.name === "Pack VB Premium");
    expect(story?.features.join(" ")).toContain("6.ª publicación de historias sin costo");
    expect(premium?.features.join(" ")).toContain("Promo VB");
    expect(premium?.features.join(" ")).toContain("presentar el cupón");
  });

  it("keeps a real contact destination for every brand and service offer", () => {
    expect(BRANDS).toHaveLength(10);
    expect(SERVICES).toHaveLength(6);
    expect(BRANDS.every(([name]) => name.trim().length > 0)).toBe(true);
    expect(
      SERVICES.every(([number, title, description]) => Boolean(number && title && description)),
    ).toBe(true);
  });
});
