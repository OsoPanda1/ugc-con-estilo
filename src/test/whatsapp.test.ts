import { describe, expect, it } from "vitest";
import {
  buildCollaborationBriefUrl,
  buildWhatsAppUrl,
  normalizeWhatsAppNumber,
} from "@/lib/whatsapp";

describe("WhatsApp contact links", () => {
  it("normalizes formatted numbers without changing the destination", () => {
    expect(normalizeWhatsAppNumber("+52 56 3344 0621")).toBe("525633440621");
    expect(buildWhatsAppUrl("+52 56 3344 0621")).toBe("https://wa.me/525633440621");
  });

  it("prepares a complete brief with trimmed user data and explicit defaults", () => {
    const url = buildCollaborationBriefUrl("+52 56 3344 0621", {
      name: "  Ana Pérez  ",
      brand: "  Marca Real  ",
      email: "  ana@example.com  ",
      service: "Pack VB Premium",
      date: "",
      details: "  Lanzamiento de producto  ",
      reference: "",
    });
    const message = decodeURIComponent(new URL(url).searchParams.get("text") || "");

    expect(url.startsWith("https://wa.me/525633440621?text=")).toBe(true);
    expect(message).toContain("Nombre: Ana Pérez");
    expect(message).toContain("Marca/empresa: Marca Real");
    expect(message).toContain("Correo: ana@example.com");
    expect(message).toContain("Servicio de interés: Pack VB Premium");
    expect(message).toContain("Fecha estimada: Por definir");
    expect(message).toContain("Objetivo y detalles: Lanzamiento de producto");
    expect(message).toContain("Referencias: No compartidas");
  });

  it("never creates a WhatsApp destination when no valid number exists", () => {
    expect(buildWhatsAppUrl("sin número", "Hola")).toBe("");
  });
});
