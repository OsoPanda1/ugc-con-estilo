import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clapperboard,
  Instagram,
  MessageCircle,
  Mic2,
  Sparkles,
  Video,
} from "lucide-react";
import { SERVICES } from "@/lib/ugc-content";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios UGC | Valeria Bautista" },
      {
        name: "description",
        content:
          "Videos UGC, historias, voiceover, tendencias y colaboraciones para marcas en CDMX.",
      },
    ],
  }),
  component: ServicesPage,
});

const iconByNumber = [Video, Instagram, Sparkles, MessageCircle, Clapperboard, Mic2];

function ServicesPage() {
  const settings = useSiteSettings();
  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="SERVICIOS · UGC & ESTRATEGIA"
        title={
          <>
            Contenido con intención.
            <br />
            <em>Ideas con personalidad.</em>
          </>
        }
        lead="Formatos creativos para presentar productos, contar experiencias y conectar una marca con su audiencia. Cada colaboración define objetivo, entregables, plazos y derechos de uso antes de comenzar."
      />
      <section className="ugc-page-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>QUÉ PODEMOS CREAR</SectionLabel>
              <h2>
                El formato adecuado
                <br />
                <em>para tu mensaje.</em>
              </h2>
            </div>
          </div>
          <div className="ugc-services-grid">
            {SERVICES.map(([number, title, description, tag], index) => {
              const Icon = iconByNumber[index] || Sparkles;
              return (
                <article className="ugc-service-card" key={number}>
                  <div className="ugc-service-card__top">
                    <span>{number}</span>
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="ugc-service-card__footer">
                    <span>{tag}</span>
                    <a
                      href={"/contacto?service=" + encodeURIComponent(title)}
                      aria-label={"Cotizar " + title}
                    >
                      <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="ugc-page-section ugc-steps-section">
        <div className="ugc-page-section__inner">
          <SectionLabel>PROCESO DE COLABORACIÓN</SectionLabel>
          <div className="ugc-steps-grid">
            {[
              [
                "01",
                "Brief",
                "Conocemos el negocio, el público, los objetivos y los formatos de interés.",
              ],
              [
                "02",
                "Propuesta",
                "Confirmamos entregables, fechas, precio, alcance y derechos de uso.",
              ],
              ["03", "Creación", "Producimos el contenido según el concepto acordado."],
              [
                "04",
                "Revisión y entrega",
                "Revisamos los ajustes pactados y entregamos los archivos acordados.",
              ],
            ].map(([number, title, description]) => (
              <article key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="ugc-section-cta">
            <div>
              <h2>¿Ya tienes una idea?</h2>
              <p>Cuéntanos qué quieres comunicar y armaremos una propuesta.</p>
            </div>
            <a className="ugc-button" href="/contacto">
              Preparar mi brief <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
