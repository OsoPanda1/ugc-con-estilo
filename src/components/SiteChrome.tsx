import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Instagram, Mail, Menu, MessageCircle, X } from "lucide-react";
import { cms, DEFAULT_SETTINGS, type SiteSettings } from "@/lib/cms-client";
import { ValeriaBrand } from "@/components/ValeriaBrand";

const navigation = [
  ["Inicio", "/"],
  ["Portafolio", "/portafolio"],
  ["Servicios", "/servicios"],
  ["Tarifas", "/tarifas"],
  ["Marcas", "/marcas"],
  ["Opiniones", "/opiniones"],
  ["Sobre mí", "/sobre-mi"],
  ["Contacto", "/contacto"],
] as const;

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    if (!cms) return;
    let active = true;
    cms
      .from("site_settings")
      .select("value")
      .eq("id", "main")
      .maybeSingle()
      .then(({ data }) => {
        if (active && data?.value) setSettings({ ...DEFAULT_SETTINGS, ...data.value });
      })
      .catch(() => {
        // The public experience intentionally keeps its safe defaults if Supabase is unavailable.
      });
    return () => {
      active = false;
    };
  }, []);

  return settings;
}

export function SiteHeader({ settings = DEFAULT_SETTINGS }: { settings?: SiteSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsapp = (settings.contact_whatsapp || DEFAULT_SETTINGS.contact_whatsapp).replace(/\\D/g, "");
  const helloMessage = encodeURIComponent("Hola Valeria, me gustaría conocer tus paquetes de contenido UGC.");
  return (
    <>
      <div className="announcement announcement--global">
        <span>{settings.announcement || DEFAULT_SETTINGS.announcement}</span>
        <a href={"/contacto?service=" + encodeURIComponent("Pack VB Premium")}>Agenda una colaboración <ArrowUpRight size={13} /></a>
      </div>
      <header className="site-header site-header--global">
        <a className="site-header__brand" href="/" aria-label="Valeria Bautista, inicio">
          <ValeriaBrand linked={false} />
        </a>
        <nav className={"main-nav" + (menuOpen ? " main-nav--open" : "")} aria-label="Navegación principal">
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="header-cta header-cta--global" href={"https://wa.me/" + whatsapp + "?text=" + helloMessage} target="_blank" rel="noreferrer">
          Hablemos <ArrowUpRight size={15} />
        </a>
        <button className="menu-toggle menu-toggle--global" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((value) => !value)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}

export function SiteFooter({ settings = DEFAULT_SETTINGS }: { settings?: SiteSettings }) {
  const whatsapp = (settings.contact_whatsapp || DEFAULT_SETTINGS.contact_whatsapp).replace(/\\D/g, "");
  const email = settings.contact_email || DEFAULT_SETTINGS.contact_email;
  const instagram = settings.instagram_url || DEFAULT_SETTINGS.instagram_url;
  return (
    <footer className="site-footer site-footer--global">
      <div className="site-footer__global-main">
        <div className="site-footer__identity">
          <a className="site-header__brand" href="/" aria-label="Volver al inicio"><ValeriaBrand footer linked={false} /></a>
          <p>Historias reales. Conexiones que importan.</p>
          <span className="site-footer__signature-note">CREATIVIDAD · ESTRATEGIA · CONEXIÓN</span>
        </div>
        <div className="site-footer__contact">
          <span className="site-footer__label">CONTACTO DIRECTO</span>
          <a href={"mailto:" + email}><Mail size={16} />{email}<ArrowUpRight size={13} /></a>
          <a href={"https://wa.me/" + whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={16} />WhatsApp +{whatsapp}<ArrowUpRight size={13} /></a>
          <a href={instagram} target="_blank" rel="noreferrer"><Instagram size={16} />Instagram oficial<ArrowUpRight size={13} /></a>
        </div>
        <div className="site-footer__pages">
          <span className="site-footer__label">EXPLORA</span>
          {navigation.slice(1).map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </div>
      </div>
      <div className="site-footer__global-bottom">
        <span>© {new Date().getFullYear()} Valeria Bautista · UGC Creator & Content Strategy</span>
        <span>Tecnología creada por TAMV ONLINE NETWORK</span>
        <strong>ORGULLOSAMENTE REALMONTENSES</strong>
      </div>
    </footer>
  );
}

export function SiteFrame({ children, settings }: { children: ReactNode; settings?: SiteSettings }) {
  const resolvedSettings = settings || DEFAULT_SETTINGS;
  return (
    <div className="site-shell ugc-site-shell">
      <SiteHeader settings={resolvedSettings} />
      <main className="ugc-page-main">{children}</main>
      <SiteFooter settings={resolvedSettings} />
    </div>
  );
}

export function SitePageHeading({ eyebrow, title, lead }: { eyebrow: string; title: ReactNode; lead: string }) {
  return (
    <section className="ugc-page-hero ugc-page-section">
      <div className="ugc-page-hero__copy">
        <p className="ugc-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="ugc-page-hero__lead">{lead}</p>
      </div>
      <span className="ugc-page-hero__watermark" aria-hidden="true">VB</span>
      <span className="ugc-page-hero__rule" aria-hidden="true" />
    </section>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="ugc-eyebrow ugc-section-label">{children}</p>;
}
