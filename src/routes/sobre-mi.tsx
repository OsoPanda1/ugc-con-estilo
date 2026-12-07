import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import portrait from "@/assets/portrait.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: "Sobre Valeria Bautista | Creadora UGC" },
      {
        name: "description",
        content:
          "Conoce el enfoque de Valeria Bautista como creadora UGC y estratega de contenido en Ciudad de México.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const settings = useSiteSettings();
  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="SOBRE MÍ · VALERIA BAUTISTA"
        title={
          <>
            Contenido humano.
            <br />
            <em>Intención en cada historia.</em>
          </>
        }
        lead="Soy Valeria Bautista, creadora UGC y estratega de contenido en Ciudad de México. Mi enfoque combina una mirada visual cuidada con mensajes claros y cercanos a la experiencia real de cada producto o lugar."
      />
      <section className="ugc-page-section ugc-about-section">
        <div className="ugc-page-section__inner ugc-about-layout">
          <div className="ugc-about-portrait">
            <img
              src={portrait.url}
              alt="Retrato de Valeria Bautista"
              loading="lazy"
              decoding="async"
            />
            <span>UGC CREATOR · CDMX</span>
          </div>
          <div className="ugc-about-copy">
            <SectionLabel>MI ENFOQUE</SectionLabel>
            <h2>
              Una buena historia no solo muestra. <em>Conecta.</em>
            </h2>
            <p>
              Trabajo con formatos de contenido pensados para presentar experiencias, belleza,
              lifestyle, restaurantes, lugares y productos con una narrativa natural. La prioridad
              es entender qué debe comunicar cada pieza, a quién se dirige y en qué contexto se
              utilizará.
            </p>
            <p>
              Cada colaboración comienza con una conversación sobre objetivos, referencias y
              entregables. Antes de producir definimos tiempos, revisiones pactadas, canales de
              publicación, derechos de uso y presupuesto, para que ambas partes sepan qué esperar.
            </p>
            <a className="ugc-button" href="/contacto">
              Cuéntame tu proyecto <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="ugc-page-section ugc-values-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>PRINCIPIOS DE TRABAJO</SectionLabel>
              <h2>
                Claridad, cuidado y <em>criterio creativo.</em>
              </h2>
            </div>
          </div>
          <div className="ugc-values-grid">
            {[
              [
                "Autenticidad",
                "Una voz natural y una narrativa coherente con el producto o la experiencia.",
              ],
              ["Intención", "Cada entrega responde a un objetivo conversado con la marca."],
              [
                "Transparencia",
                "Los entregables, las condiciones y el uso del material quedan definidos.",
              ],
              ["Respeto", "Las marcas y testimonios se muestran sin atribuciones no autorizadas."],
            ].map(([title, description], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <Check size={18} />
              </article>
            ))}
          </div>
          <div className="ugc-about-banner">
            <img
              src={p1.url}
              alt="Composición visual de la identidad de Valeria Bautista"
              loading="lazy"
              decoding="async"
            />
            <div>
              <SectionLabel>CONTENIDO PARA MARCAS</SectionLabel>
              <h2>
                La idea correcta merece <em>una gran ejecución.</em>
              </h2>
              <a className="ugc-inline-link" href="/portafolio">
                Explorar portafolio <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
