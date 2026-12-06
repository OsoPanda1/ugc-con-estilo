import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const cmsConfigured = Boolean(url && anonKey);
export const cms = cmsConfigured ? createClient(url!, anonKey!, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
}) : null;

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
  hero_description: "Creo contenido UGC y narrativas visuales que acercan marcas a personas reales. Ideas frescas, estética cuidada y estrategia para convertir cada experiencia en una historia que merece compartirse.",
  contact_email: "valeriabtru@gmail.com",
  contact_whatsapp: "525633440621",
  instagram_url: "https://www.instagram.com/valeriabtru_oficial/",
  announcement: "CREADORA UGC · ESTRATEGIA DE CONTENIDO · CDMX",
};
