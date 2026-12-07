export type CollaborationBrief = {
  name: string;
  brand: string;
  email: string;
  service: string;
  date: string;
  details: string;
  reference: string;
};

export function normalizeWhatsAppNumber(value: string): string {
  return value.replace(/\D/g, "");
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const normalizedPhone = normalizeWhatsAppNumber(phone);
  if (!normalizedPhone) return "";
  const base = `https://wa.me/${normalizedPhone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function buildCollaborationBriefUrl(
  phone: string,
  brief: CollaborationBrief,
): string {
  const message = [
    "Hola Valeria, me gustaría solicitar una propuesta de colaboración UGC.",
    `Nombre: ${brief.name.trim()}`,
    `Marca/empresa: ${brief.brand.trim()}`,
    `Correo: ${brief.email.trim()}`,
    `Servicio de interés: ${brief.service.trim()}`,
    `Fecha estimada: ${brief.date || "Por definir"}`,
    `Objetivo y detalles: ${brief.details.trim() || "Por conversar"}`,
    `Referencias: ${brief.reference.trim() || "No compartidas"}`,
  ].join("\n");

  return buildWhatsAppUrl(phone, message);
}
