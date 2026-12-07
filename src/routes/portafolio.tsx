import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Image, Play, AudioLines } from "lucide-react";
import portrait from "@/assets/portrait.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import creatorMilestone from "@/assets/490293620_4851377208420946_9162258111814359330_n.jpg";
import creatorPortrait from "@/assets/754307007_122093382585414264_5046662048824482160_n.jpg";
import diningExperience from "@/assets/912123531_1558136059668445_6452452086758539328_n.jpg";
import hairExperience from "@/assets/Screenshot_20261206171948.png";
import lifestyleExperience from "@/assets/Screenshot_20261206172117.png";
import { cms, type PortfolioMedia } from "@/lib/cms-client";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/portafolio")({
  head: () => ({
    meta: [
      { title: "Portafolio UGC | Valeria Bautista" },
      {
        name: "description",
        content:
          "Galería de muestras creativas en belleza, lifestyle, productos, restaurantes y experiencias.",
      },
    ],
  }),
  component: PortfolioPage,
});

type GalleryItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  format: string;
  mediaType: "image" | "video" | "audio";
  mediaUrl: string;
  posterUrl?: string | null;
};

const staticItems: GalleryItem[] = [
  {
    id: "portrait",
    title: "Retrato de creadora",
    category: "Retrato",
    description:
      "Presentación visual de Valeria Bautista como creadora UGC y estratega de contenido.",
    format: "Identidad",
    mediaType: "image",
    mediaUrl: portrait.url,
  },
  {
    id: "brand",
    title: "Identidad Valeria Bautista",
    category: "Identidad",
    description: "Composición visual para presentar la dirección creativa del portafolio.",
    format: "Branding",
    mediaType: "image",
    mediaUrl: p1.url,
  },
  {
    id: "lifestyle",
    title: "Lifestyle y producto",
    category: "Lifestyle",
    description:
      "Muestra visual de estilo; no representa una campaña comercial ni resultados de marca verificados.",
    format: "Muestra visual",
    mediaType: "image",
    mediaUrl: p2.url,
  },
  {
    id: "experiences",
    title: "Lugares y experiencias",
    category: "Experiencias",
    description: "Muestra visual para narrativas de experiencias y lugares.",
    format: "Muestra visual",
    mediaType: "image",
    mediaUrl: p3.url,
  },
  {
    id: "campaign",
    title: "Dirección de campaña",
    category: "Campaña",
    description: "Imagen editorial de referencia para explorar una idea creativa.",
    format: "Dirección creativa",
    mediaType: "image",
    mediaUrl: hero.url,
  },
  {
    id: "creator-portrait",
    title: "Retrato cercano de la creadora",
    category: "Belleza",
    description: "Fotografía original de Valeria para mostrar su presencia y estilo visual. No se presenta como aval comercial ni como anuncio pagado.",
    format: "Retrato",
    mediaType: "image",
    mediaUrl: creatorPortrait,
  },
  {
    id: "hair-care-experience",
    title: "Cuidado capilar y belleza",
    category: "Belleza",
    description: "Muestra visual de una experiencia de cuidado capilar, sin atribuir resultados no verificados a marcas o productos.",
    format: "Experiencia de belleza",
    mediaType: "image",
    mediaUrl: hairExperience,
  },
  {
    id: "lifestyle-moment",
    title: "Un momento lifestyle",
    category: "Lifestyle",
    description: "Fotografía lifestyle para propuestas de contenido cercano y cotidiano.",
    format: "Lifestyle",
    mediaType: "image",
    mediaUrl: lifestyleExperience,
  },
  {
    id: "dining-experience",
    title: "Narrativa gastronómica",
    category: "Experiencias",
    description: "Muestra visual de una experiencia gastronómica; la imagen no implica patrocinio o recomendación del establecimiento.",
    format: "Experiencia",
    mediaType: "image",
    mediaUrl: diningExperience,
  },
  {
    id: "creator-journey",
    title: "Una parte del recorrido personal",
    category: "Detrás de cámaras",
    description: "Fotografía personal del recorrido de la creadora, no asociada a una campaña ni atribuida como testimonio de marca.",
    format: "Retrato personal",
    mediaType: "image",
    mediaUrl: creatorMilestone,
  },
];

function PortfolioPage() {
  const settings = useSiteSettings();
  const [media, setMedia] = useState<PortfolioMedia[]>([]);
  const [filter, setFilter] = useState("Todos");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!cms) return;
    let active = true;
    void Promise.resolve(
      cms
        .from("site_media")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true }),
    )
      .then(({ data, error }) => {
        if (!active) return;
        if (error)
          setStatus(
            "La galería publicada del CMS no está disponible en este momento. Se muestran las muestras visuales locales.",
          );
        else if (data) setMedia(data as PortfolioMedia[]);
      })
      .catch(() => {
        if (active)
          setStatus(
            "No se pudo conectar con la biblioteca multimedia. Las muestras visuales locales siguen disponibles.",
          );
      });
    return () => {
      active = false;
    };
  }, []);

  const uploaded: GalleryItem[] = media.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category || "Otros",
    description: item.description || "Contenido publicado por Valeria Bautista.",
    format:
      item.media_type === "video"
        ? "Video UGC"
        : item.media_type === "audio"
          ? "Voiceover"
          : "Fotografía",
    mediaType: item.media_type,
    mediaUrl: item.media_url,
    posterUrl: item.poster_url,
  }));
  const allItems = [...staticItems, ...uploaded];
  const categories = ["Todos", ...Array.from(new Set(allItems.map((item) => item.category)))];
  const shown = filter === "Todos" ? allItems : allItems.filter((item) => item.category === filter);

  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="PORTAFOLIO · MUESTRAS CREATIVAS"
        title={
          <>
            Ideas que capturan
            <br />
            <em>la atención.</em>
          </>
        }
        lead="Explora formatos visuales y piezas publicadas. Las muestras editoriales ilustran la dirección creativa; las campañas y resultados se identifican como tales solo cuando están documentados y autorizados."
      />
      <section className="ugc-page-section ugc-gallery-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>GALERÍA</SectionLabel>
              <h2>
                Una historia, <em>muchos formatos.</em>
              </h2>
            </div>
            <span className="ugc-counter">{String(shown.length).padStart(2, "0")} PIEZAS</span>
          </div>
          <div className="ugc-filter-bar" role="group" aria-label="Filtrar galería">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={filter === category ? "ugc-filter-chip is-active" : "ugc-filter-chip"}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
              >
                {category}
              </button>
            ))}
          </div>
          {status && (
            <p className="ugc-status" role="status">
              {status}
            </p>
          )}
          <div className="ugc-gallery-grid">
            {shown.map((item, index) => (
              <article className="ugc-gallery-card" key={item.id}>
                <div
                  className={"ugc-gallery-card__media ugc-gallery-card__media--" + item.mediaType}
                >
                  {item.mediaType === "image" ? (
                    <img src={item.mediaUrl} alt={item.title} loading="lazy" decoding="async" />
                  ) : item.mediaType === "video" ? (
                    <video
                      src={item.mediaUrl}
                      poster={item.posterUrl || undefined}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={item.title}
                    />
                  ) : (
                    <div className="ugc-audio-card">
                      <AudioLines size={34} />
                      <span>VOICEOVER</span>
                      <audio
                        src={item.mediaUrl}
                        controls
                        preload="metadata"
                        aria-label={item.title}
                      />
                    </div>
                  )}
                  <span className="ugc-gallery-card__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ugc-gallery-card__type">
                    {item.mediaType === "video" ? (
                      <Play size={13} />
                    ) : item.mediaType === "audio" ? (
                      <AudioLines size={13} />
                    ) : (
                      <Image size={13} />
                    )}
                    {item.format}
                  </span>
                </div>
                <div className="ugc-gallery-card__body">
                  <p className="ugc-eyebrow">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href={"/contacto?service=" + encodeURIComponent(item.format)}
                    className="ugc-inline-link"
                  >
                    Crear una pieza similar <ArrowUpRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="ugc-disclaimer">
            Las piezas estáticas de muestra no se presentan como avales de marcas, anuncios pagados
            ni resultados de campaña. El material del CMS aparece únicamente después de ser
            publicado desde el panel.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
