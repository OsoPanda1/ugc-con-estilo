import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { PRICING_PACKS } from "@/lib/ugc-content";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/tarifas")({
  head: () => ({
    meta: [
      { title: "Tarifas y paquetes UGC | Valeria Bautista" },
      {
        name: "description",
        content:
          "Conoce STORY Pack, Pack VB Premium, Pack Voiceover y la suscripción anual de contenido.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const settings = useSiteSettings();
  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="TARIFAS · PAQUETES"
        title={
          <>
            Una propuesta clara.
            <br />
            <em>Contenido memorable.</em>
          </>
        }
        lead="Elige el paquete que se adapte a tu campaña. Los entregables y el calendario se confirman con la marca antes de iniciar; los importes están expresados en pesos mexicanos."
      />
      <section className="ugc-page-section ugc-pricing-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>PAQUETES DISPONIBLES</SectionLabel>
              <h2>
                Invierte en una historia
                <br />
                <em>que conecte.</em>
              </h2>
            </div>
            <p>El detalle de cada oferta es visible antes de solicitar una propuesta.</p>
          </div>
          <div className="pricing-list ugc-pricing-list">
            {PRICING_PACKS.map((pack, index) => (
              <article
                key={pack.name}
                className={"price-card" + (pack.featured ? " price-card--featured" : "")}
              >
                <div className="price-card__top">
                  <span>
                    {String(index + 1).padStart(2, "0")} / {pack.note}
                  </span>
                  {pack.badge && <span className="price-badge">{pack.badge}</span>}
                </div>
                <div className="price-card__main">
                  <div className="price-card__intro">
                    <h3>{pack.name}</h3>
                    <p className="price-card__detail">{pack.detail}</p>
                  </div>
                  <p className="price-card__price">
                    <span>{pack.price}</span>
                    <small>{pack.suffix}</small>
                  </p>
                </div>
                <ul className="price-card__features">
                  {pack.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="price-card__cta"
                  href={"/contacto?service=" + encodeURIComponent(pack.name)}
                >
                  Consultar paquete <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>
          <p className="ugc-disclaimer">
            El Pack Anual VB corresponde a $12,499 MXN por 12 meses completos, no a un cobro
            mensual. El cupón Promo VB no representa un descuento de porcentaje fijo: su valor y
            condiciones se acuerdan con la marca. Impuestos, pauta, traslados, exclusividad y
            derechos de uso adicionales deben quedar definidos en la propuesta.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
