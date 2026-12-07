import { createClient } from "@supabase/supabase-js";

const rawUrl =
  typeof import.meta.env["VITE_SUPABASE_URL"] === "string"
    ? import.meta.env["VITE_SUPABASE_URL"].trim()
    : "";
const anonKey =
  typeof import.meta.env["VITE_SUPABASE_ANON_KEY"] === "string"
    ? import.meta.env["VITE_SUPABASE_ANON_KEY"].trim()
    : "";

function normalizeSupabaseUrl(value: string): string | null {
  if (!value) return null;
  try {
    const parsed = new URL(value);
    const isLocalhost = ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname);
    const protocolAllowed =
      parsed.protocol === "https:" || (isLocalhost && parsed.protocol === "http:");
    if (!protocolAllowed || parsed.username || parsed.password || parsed.search || parsed.hash)
      return null;
    if (parsed.pathname !== "/" && parsed.pathname !== "") return null;
    return parsed.origin;
  } catch {
    return null;
  }
}

export const SUPABASE_URL = normalizeSupabaseUrl(rawUrl);
export const cmsConfigured = Boolean(
  SUPABASE_URL && anonKey && anonKey !== "undefined" && anonKey !== "null",
);
export const CMS_CONFIGURATION_MESSAGE =
  !rawUrl || !anonKey
    ? "Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY. Configura ambas variables públicas en el entorno de despliegue."
    : !SUPABASE_URL
      ? "VITE_SUPABASE_URL no es una URL Supabase válida. Usa HTTPS en producción o localhost para desarrollo."
      : !cmsConfigured
        ? "La configuración pública de Supabase no es válida."
        : "";

export const cms =
  cmsConfigured && SUPABASE_URL
    ? createClient(SUPABASE_URL, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

export const OWNER_EMAIL = "valeriabtru@gmail.com";

export type PortfolioMedia = {
  id: string;
  title: string;
  category: string;
  media_type: "image" | "video" | "audio";
  media_url: string;
  poster_url: string | null;
  description: string;
  published: boolean;
  sort_order: number;
  created_at?: string;
};

export type SiteSettings = {
  hero_title: string;
  hero_description: string;
  contact_email: string;
  contact_whatsapp: string;
  instagram_url: string;
  announcement: string;
};

export const DEFAULT_SETTINGS: SiteSettings = {
  hero_title: "Tu marca merece una historia que se siente.",
  hero_description:
    "Creo contenido UGC y narrativas visuales que acercan marcas a personas reales. Ideas frescas, estética cuidada y estrategia para convertir cada experiencia en una historia que merece compartirse.",
  contact_email: "valeriabtru@gmail.com",
  contact_whatsapp: "525633440621",
  instagram_url: "https://www.instagram.com/valeriabtru_oficial/",
  announcement: "CREADORA UGC · ESTRATEGIA DE CONTENIDO · CDMX",
};
