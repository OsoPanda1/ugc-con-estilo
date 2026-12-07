import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import collaborationsImage from "@/assets/colaboraciones.png";
import { BRANDS } from "@/lib/ugc-content";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/marcas")({
  head: () => ({
    meta: [
      { title: "Marcas y colaboraciones | Valeria Bautista" },
      {
        name: "description",
        content:
          "Directorio de marcas y espacios de colaboración registrados en el portafolio de Valeria Bautista.",
      },
    ],
  }),
  component: BrandsPage,
});

function BrandsPage() {
  const settings = useSiteSettings();
  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="MARCAS · COLABORACIONES"
        title={
          <>
            Cada marca tiene
            <br />
            <em>su propia historia.</em>
          </>
        }
        lead="Un registro visual de marcas y espacios vinculados al recorrido creativo. La presencia en esta página documenta la colaboración registrada; no implica patrocinio, aval ni una opinión emitida por la marca."
      />
      <section className="ugc-page-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>EXPERIENCIA DE COLABORACIÓN</SectionLabel>
              <h2>
                Universos distintos.
                <br />
                <em>Una narrativa auténtica.</em>
              </h2>
            </div>
            <span className="ugc-counter">{String(BRANDS.length).padStart(2, "0")} REGISTROS</span>
          </div>
          <figure className="ugc-brands-collage">
            <img
              src={collaborationsImage}
              alt="Composición gráfica con marcas incluidas en el portafolio de Valeria Bautista"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Composición de referencia del registro de colaboraciones. Los usos de marca deben
              respetar las autorizaciones correspondientes.
            </figcaption>
          </figure>
          <div className="ugc-brands-grid">
            {BRANDS.map(([brand, category], index) => (
              <article className="ugc-brand-card" key={brand}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{brand}</h3>
                <p>{category}</p>
                <a
                  href={"/contacto?brand=" + encodeURIComponent(brand)}
                  aria-label={"Consultar una colaboración con " + brand}
                >
                  Conversar sobre una campaña <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
          <p className="ugc-disclaimer">
            Los nombres y logotipos pertenecen a sus respectivos titulares. Su aparición no indica
            que exista un endorsement ni que la marca haya autorizado un testimonio público.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
