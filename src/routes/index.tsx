import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Clapperboard,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import portrait from "@/assets/portrait.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";
import collaborationsImage from "@/assets/colaboraciones.png";
import creatorMilestone from "@/assets/490293620_4851377208420946_9162258111814359330_n.jpg";
import creatorPortrait from "@/assets/754307007_122093382585414264_5046662048824482160_n.jpg";
import diningExperience from "@/assets/912123531_1558136059668445_6452452086758539328_n.jpg";
import hairExperience from "@/assets/Screenshot_20261206171948.png";
import lifestyleExperience from "@/assets/Screenshot_20261206172117.png";
import brandBanner from "@/assets/Valeria Bautista_ Conexión que convierte.png";
import { cms, DEFAULT_SETTINGS, type PortfolioMedia, type SiteSettings } from "@/lib/cms-client";
import { ValeriaBrand } from "@/components/ValeriaBrand";
import { buildWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/whatsapp";
import { BRANDS as brands, SERVICES as services, PRICING_PACKS as prices } from "@/lib/ugc-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Valeria Bautista | Creadora UGC & Estratega de Contenido en CDMX" },
      {
        name: "description",
        content:
          "Contenido UGC, videos para marcas, lifestyle, belleza, restaurantes y experiencias en Ciudad de México. Conoce los servicios y solicita una cotización.",
      },
      { name: "theme-color", content: "#07070a" },
      { property: "og:title", content: "Valeria Bautista — UGC con intención" },
      {
        property: "og:description",
        content:
          "Autenticidad que conecta marcas con personas. Creadora UGC y estratega de contenido en CDMX.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const WHATSAPP = "525633440621";
const EMAIL = "valeriabtru@gmail.com";
const INSTAGRAM = "https://www.instagram.com/valeriabtru_oficial/";
const nav = [
  ["Inicio", "/"],
  ["Portafolio", "/portafolio"],
  ["Servicios", "/servicios"],
  ["Tarifas", "/tarifas"],
  ["Marcas", "/marcas"],
  ["Opiniones", "/opiniones"],
  ["Sobre mí", "/sobre-mi"],
  ["Contacto", "/contacto"],
];
type Work = {
  img: string;
  niche: string;
  format: string;
  title: string;
  note: string;
  mediaType?: "image" | "video" | "audio";
  mediaUrl?: string;
};

const works: Work[] = [
  {
    img: creatorPortrait,
    niche: "Belleza",
    format: "Retrato de creadora",
    title: "Belleza en primera persona",
    note: "Retrato original de Valeria para presentar a la creadora y su estética visual; no representa un aval ni una campaña pagada.",
  },
  {
    img: hairExperience,
    niche: "Cuidado personal",
    format: "Experiencia de belleza",
    title: "Cuidado capilar y detalle",
    note: "Muestra visual de una experiencia de cuidado capilar. No se atribuyen resultados específicos a una marca o producto.",
  },
  {
    img: lifestyleExperience,
    niche: "Lifestyle",
    format: "Contenido cotidiano",
    title: "Un momento, una historia",
    note: "Fotografía lifestyle para ilustrar narrativas cercanas. El contexto de campaña y los entregables se definen con cada marca.",
  },
  {
    img: diningExperience,
    niche: "Experiencias",
    format: "Experiencia gastronómica",
    title: "Sabores que cuentan",
    note: "Muestra visual de una experiencia gastronómica; su presencia no implica patrocinio ni aval del establecimiento.",
  },
  {
    img: creatorMilestone,
    niche: "Detrás de cámaras",
    format: "Retrato personal",
    title: "La persona detrás del contenido",
    note: "Fotografía del recorrido personal de la creadora, no vinculada a una campaña comercial ni utilizada como testimonio de marca.",
  },
];

const pillars = [
  ["Autenticidad", "Una voz cercana y natural."],
  ["Conexión emocional", "Historias que se sienten humanas."],
  ["Comunidad", "Contenido que invita a conversar."],
  ["Confianza", "Claridad en el mensaje y el proceso."],
  ["Diversidad creativa", "Distintos formatos y escenarios."],
  ["Alcance", "Piezas pensadas para cada plataforma."],
];
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
function SectionHeading({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: React.ReactNode;
  copy?: string;
}) {
  return (
    <div className="section-heading">
      <Eyebrow>{kicker}</Eyebrow>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
function TamvSignature({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={"tamv-signature" + (compact ? " tamv-signature--compact" : "")}
      aria-label="Tecnología creada por TAMV Online Network"
    >
      <span className="tamv-mark" aria-hidden="true">
        <span className="tamv-mark__core">T</span>
        <span className="tamv-mark__spark">✦</span>
      </span>
      <span className="tamv-signature__copy">
        <strong>
          TAMV <i>ONLINE</i>
        </strong>
        <small>NETWORK · ORGULLOSAMENTE REALMONTENSES</small>
      </span>
    </span>
  );
}

function Index() {
  const [cmsSettings, setCmsSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [cmsMedia, setCmsMedia] = useState<PortfolioMedia[]>([]);
  const [filter, setFilter] = useState("Todos");
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    email: "",
    service: "Pack VB Premium",
    date: "",
    details: "",
    reference: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [preparedBriefLink, setPreparedBriefLink] = useState("");
  const [reviews, setReviews] = useState<
    Array<{
      id: string;
      client_name: string;
      brand_name: string | null;
      role: string | null;
      comment: string;
      rating: number;
    }>
  >([]);
  const [reviewForm, setReviewForm] = useState({
    client_name: "",
    brand_name: "",
    role: "",
    comment: "",
    rating: 5,
    consent: false,
  });
  const [reviewNotice, setReviewNotice] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const dynamicWorks = cmsMedia.map((item) => ({
    img: item.media_type === "image" ? item.media_url : item.poster_url || "",
    niche: item.category,
    format:
      item.media_type === "video"
        ? "Video UGC"
        : item.media_type === "audio"
          ? "Audio / Voiceover"
          : "Fotografía",
    title: item.title,
    note: item.description || "Contenido publicado por Valeria.",
    mediaType: item.media_type,
    mediaUrl: item.media_url,
  }));
  const allWorks = [...works, ...dynamicWorks];
  const shown = filter === "Todos" ? allWorks : allWorks.filter((work) => work.niche === filter);
  const message = [
    "Hola Valeria, me gustaría solicitar una propuesta de colaboración UGC.",
    "Nombre: " + form.name.trim(),
    "Marca/empresa: " + form.brand.trim(),
    "Correo: " + form.email.trim(),
    "Servicio de interés: " + form.service,
    "Fecha estimada: " + (form.date || "Por definir"),
    "Objetivo y detalles: " + (form.details.trim() || "Por conversar"),
    "Referencias: " + (form.reference.trim() || "No compartidas"),
  ].join("\n");
  const contactPhone = normalizeWhatsAppNumber(cmsSettings.contact_whatsapp || WHATSAPP);
  const directWhatsAppUrl = buildWhatsAppUrl(contactPhone) || "#contacto";
  const preparedBriefUrl = buildWhatsAppUrl(contactPhone, message);
  const ready =
    form.name.trim() && form.brand.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  useEffect(() => {
    if (!cms) return;
    let alive = true;
    Promise.all([
      cms.from("site_settings").select("value").eq("id", "main").maybeSingle(),
      cms
        .from("site_media")
        .select("*")
        .eq("published", true)
        .order("sort_order", { ascending: true }),
      cms
        .from("client_feedback")
        .select("id,client_name,brand_name,role,comment,rating")
        .eq("approved", true)
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(6),
    ])
      .then(([settingsResult, mediaResult, reviewsResult]) => {
        if (!alive) return;
        if (settingsResult.data?.value)
          setCmsSettings({ ...DEFAULT_SETTINGS, ...settingsResult.data.value });
        if (mediaResult.data) setCmsMedia(mediaResult.data as PortfolioMedia[]);
        if (reviewsResult.data) setReviews(reviewsResult.data as typeof reviews);
      })
      .catch(() => {
        /* Keep the public site available if the optional CMS is unavailable. */
      });
    return () => {
      alive = false;
    };
  }, []);
  async function submitReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cms) {
      setReviewNotice(
        "El envío de opiniones aún no está habilitado: falta configurar el CMS seguro. Puedes contactar directamente a Valeria.",
      );
      return;
    }
    if (!reviewForm.client_name.trim() || !reviewForm.consent || reviewForm.comment.trim().length < 20) {
      setReviewNotice(
        "Escribe tu nombre, confirma el permiso de publicación y redacta una opinión de al menos 20 caracteres.",
      );
      return;
    }

    setReviewBusy(true);
    setReviewNotice("");
    try {
      const { error } = await cms.from("client_feedback").insert({
        client_name: reviewForm.client_name.trim().slice(0, 80),
        brand_name: reviewForm.brand_name.trim().slice(0, 100) || null,
        role: reviewForm.role.trim().slice(0, 100) || null,
        comment: reviewForm.comment.trim().slice(0, 1200),
        rating: Math.min(5, Math.max(1, reviewForm.rating)),
        consent_to_publish: reviewForm.consent,
        approved: false,
        published: false,
      });
      if (error) {
        setReviewNotice(
          "No se pudo enviar la opinión. El sistema puede estar pendiente de configuración; inténtalo más tarde o contacta a Valeria.",
        );
        return;
      }
      setReviewForm({
        client_name: "",
        brand_name: "",
        role: "",
        comment: "",
        rating: 5,
        consent: false,
      });
      setReviewNotice(
        "Opinión recibida. Se mostrará públicamente solo después de la revisión y aprobación de Valeria.",
      );
    } catch {
      setReviewNotice(
        "No se pudo enviar la opinión por un problema de conexión. No se publicó ningún comentario.",
      );
    } finally {
      setReviewBusy(false);
    }
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveWork(null);
        setMobileMenu(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>{cmsSettings.announcement}</span>
        <a href="#contacto">
          Agenda una colaboración <ArrowUpRight size={13} />
        </a>
      </div>
      <header className="site-header">
        <ValeriaBrand />
        <nav
          className={"main-nav" + (mobileMenu ? " main-nav--open" : "")}
          aria-label="Navegación principal"
        >
          {nav.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMobileMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contacto">
          Hablemos <ArrowUpRight size={15} />
        </a>
        <button
          className="menu-toggle"
          aria-label={mobileMenu ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        <section id="inicio" className="hero section-wrap">
          <div className="hero__copy">
            <img
              className="hero__brand-banner"
              src="/valeria-brand-banner.svg"
              alt="Valeria Bautista · UGC Creator & Content Strategy"
              width="340"
              height="110"
              fetchPriority="high"
            />
            <div className="hero__pretitle">
              <span className="status-dot" /> CONTENIDO QUE SE SIENTE, MARCAS QUE SE RECUERDAN
            </div>
            <h1>{cmsSettings.hero_title}</h1>
            <p className="hero__lead">{cmsSettings.hero_description}</p>
            <div className="hero__actions">
              <a className="button button--dark" href="#portafolio">
                Explorar portafolio <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="#contacto">
                Cotizar una campaña <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="hero__meta">
              <span>
                <b>✳</b> Belleza & lifestyle
              </span>
              <span>
                <b>✳</b> Restaurantes & lugares
              </span>
              <span>
                <b>✳</b> CDMX
              </span>
            </div>
          </div>
          <div className="hero__visual">
            <div className="hero__image-frame">
              <img
                src={creatorPortrait}
                alt="Retrato de Valeria Bautista para su portafolio profesional UGC"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero__image-overlay">
                <span>CREATIVIDAD CON INTENCIÓN</span>
                <span>CDMX · MÉXICO</span>
              </div>
            </div>
            <div className="hero__floating hero__floating--top">
              <Sparkles size={16} />
              <span>
                Historias auténticas
                <br />
                <b>con intención de marca</b>
              </span>
            </div>
            <div className="hero__floating hero__floating--bottom">
              <span className="floating-index">01 / 06</span>
              <span>
                Una idea.
                <br />
                <b>Muchas formas de conectar.</b>
              </span>
              <ArrowUpRight size={19} />
            </div>
            <div className="hero__orbit" aria-hidden="true">
              UGC · STORYTELLING · EXPERIENCIAS ·{" "}
            </div>
          </div>
          <div className="hero__bottomline">
            <span>CREATIVIDAD NATIVA PARA REDES SOCIALES</span>
            <a href="#portafolio">
              Desliza para descubrir <ChevronDown size={15} />
            </a>
          </div>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section
          className="valeria-brand-visual section-wrap"
          aria-label="Identidad visual de Valeria Bautista"
        >
          <img
            src={brandBanner}
            alt="Identidad visual Valeria Bautista: creadora UGC, estrategia de contenido y servicios para marcas"
            loading="lazy"
            decoding="async"
          />
        </section>

        <section className="brand-strip" aria-label="Marcas y colaboraciones">
          <div className="brand-strip__intro">
            <span>01 — EXPERIENCIA</span>
            <p>Marcas y espacios con los que he colaborado</p>
          </div>
          <div className="brand-strip__logos">
            {brands.slice(0, 5).map(([brand], i) => (
              <span key={brand} className={"brand-word brand-word--" + i}>
                {brand}
              </span>
            ))}
          </div>
        </section>

        <section id="portafolio" className="portfolio section-wrap section-pad">
          <div className="portfolio__top">
            <SectionHeading
              kicker="02 — EL TRABAJO"
              title={
                <>
                  Ideas que detienen
                  <br />
                  el scroll <em>con intención.</em>
                </>
              }
              copy="Una selección visual de formatos y universos creativos. Explora por categoría y abre cada pieza para verla con más detalle."
            />
            <div className="portfolio__aside">
              <span className="outline-number">{String(allWorks.length).padStart(2, "0")}</span>
              <p>
                Formatos nativos.
                <br />
                Experiencias memorables.
              </p>
            </div>
          </div>
          <div className="filter-bar" role="group" aria-label="Filtrar portafolio">
            {["Todos", ...Array.from(new Set(allWorks.map((work) => work.niche)))].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={filter === item ? "filter-chip is-active" : "filter-chip"}
                aria-pressed={filter === item}
              >
                {item}
                <span>
                  {item === "Todos"
                    ? String(allWorks.length).padStart(2, "0")
                    : String(allWorks.filter((work) => item === work.niche).length).padStart(
                        2,
                        "0",
                      )}
                </span>
              </button>
            ))}
          </div>
          <div className="work-grid">
            {shown.map((work, i) => (
              <button
                className={"work-card work-card--" + i}
                key={work.title}
                onClick={() => setActiveWork(work)}
                aria-label={"Abrir muestra: " + work.title}
              >
                <span
                  className={
                    "work-card__image" +
                    (work.mediaType === "audio" ? " work-card__image--audio" : "")
                  }
                >
                  {work.mediaType === "audio" ? (
                    <span className="audio-cover" aria-label="Contenido de audio">
                      <span>VOICE</span>
                      <strong>UGC</strong>
                      <small>VALERIA BAUTISTA</small>
                    </span>
                  ) : (
                    <img
                      src={work.img || portrait.url}
                      alt={"Muestra visual de contenido UGC: " + work.niche}
                      loading="lazy"
                    />
                  )}
                  {(work.mediaType === "video" || work.mediaType === "audio") && (
                    <span className="work-card__index">
                      {work.mediaType === "video" ? "VIDEO" : "AUDIO"}
                    </span>
                  )}
                  <span className="work-card__open">
                    <ArrowUpRight size={21} />
                  </span>
                  <span className="work-card__index">0{i + 1}</span>
                </span>
                <span className="work-card__meta">
                  <span>
                    {work.niche} <i>·</i> {work.format}
                  </span>
                  <strong>{work.title}</strong>
                  <span className="work-card__view">
                    Ver muestra <ArrowUpRight size={13} />
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="portfolio-note">
            <span>PORTAFOLIO EN EVOLUCIÓN</span> Cada pieza se incorpora con contexto y cuidado. Los
            resultados de campaña, métricas y derechos de uso se publicarán únicamente cuando estén
            documentados y autorizados por la marca correspondiente.
          </p>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section
          className="editorial-showcase section-wrap section-pad"
          aria-labelledby="editorial-showcase-title"
        >
          <div className="editorial-showcase__head">
            <div>
              <Eyebrow>03 — DIRECCIÓN CREATIVA</Eyebrow>
              <h2 id="editorial-showcase-title">
                Una historia visual.
                <br />
                <em>Muchos puntos de conexión.</em>
              </h2>
            </div>
            <p>
              Un lookbook editorial combina retrato, producto, lugares y mensajes breves. Esta
              selección muestra la dirección visual del portafolio; no representa resultados de
              campañas ni avales comerciales.
            </p>
          </div>
          <div className="editorial-showcase__grid">
            <figure className="editorial-showcase__tile editorial-showcase__tile--lead">
              <img
                src={p1.url}
                alt="Composición de identidad visual de Valeria Bautista para presentar su trabajo creativo"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>01 / IDENTIDAD</span>
                <strong>Una imagen coherente con la marca.</strong>
              </figcaption>
            </figure>
            <figure className="editorial-showcase__tile editorial-showcase__tile--portrait">
              <img
                src={portrait.url}
                alt="Retrato de Valeria Bautista como pieza central de su identidad profesional"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>02 / CREADORA</span>
                <strong>La persona detrás de la historia.</strong>
              </figcaption>
            </figure>
            <figure className="editorial-showcase__tile editorial-showcase__tile--lifestyle">
              <img
                src={lifestyleExperience}
                alt="Fotografía lifestyle de Valeria Bautista en un momento cotidiano"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>03 / LIFESTYLE</span>
                <strong>Producto dentro de una experiencia.</strong>
              </figcaption>
            </figure>
            <figure className="editorial-showcase__tile editorial-showcase__tile--experience">
              <img
                src={diningExperience}
                alt="Experiencia gastronómica visual para narrativas UGC de lugares y restaurantes"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>04 / EXPERIENCIAS</span>
                <strong>Contexto que ayuda a contar.</strong>
              </figcaption>
            </figure>
            <figure className="editorial-showcase__tile editorial-showcase__tile--campaign">
              <img
                src={hero.url}
                alt="Imagen editorial adicional del portafolio para presentar una idea de campaña"
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>05 / CAMPAÑA</span>
                <strong>Una primera impresión con intención.</strong>
              </figcaption>
            </figure>
          </div>
          <div className="editorial-showcase__footer">
            <span>RETRATO · LIFESTYLE · PRODUCTO · EXPERIENCIAS</span>
            <a className="text-link" href="#contacto">
              Crear una dirección para tu marca <ArrowUpRight size={15} />
            </a>
          </div>
        </section>

        <section id="instagram" className="instagram-section section-wrap section-pad">
          <div className="instagram-section__intro">
            <SectionHeading
              kicker="04 — DESDE INSTAGRAM"
              title={
                <>
                  El universo de Valeria,
                  <br />
                  <em>directo desde sus redes.</em>
                </>
              }
              copy="Explora su perfil oficial para descubrir publicaciones, Reels, historias destacadas y colaboraciones recientes. El contenido visible depende de la disponibilidad y las condiciones de Instagram."
            />
            <a
              className="button button--dark"
              href={cmsSettings.instagram_url || INSTAGRAM}
              target="_blank"
              rel="noreferrer"
            >
              Ver perfil completo <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="social-showcase">
            <div className="social-showcase__feature">
              <div className="social-showcase__topline">
                <span>
                  <Instagram size={16} /> INSTAGRAM OFICIAL
                </span>
                <span>CDMX · MÉXICO</span>
              </div>
              <div className="social-showcase__identity">
                <span className="social-showcase__monogram">VB</span>
                <div>
                  <span className="social-showcase__eyebrow">CREADORA UGC & ESTRATEGA</span>
                  <h3>@valeriabtru_oficial</h3>
                  <p>
                    Contenido con personalidad, experiencias reales y narrativas visuales para
                    marcas.
                  </p>
                </div>
              </div>
              <a className="social-showcase__cta" href={INSTAGRAM} target="_blank" rel="noreferrer">
                Explorar Instagram <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="social-showcase__visuals" aria-label="Selección visual del portafolio">
              <figure className="social-showcase__visual social-showcase__visual--portrait">
                <img
                  src={portrait.url}
                  alt="Retrato original de Valeria Bautista"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>LA CREADORA</figcaption>
              </figure>
              <figure className="social-showcase__visual social-showcase__visual--lifestyle">
                <img
                  src={lifestyleExperience}
                  alt="Muestra visual de estilo lifestyle de Valeria Bautista"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>LIFESTYLE</figcaption>
              </figure>
              <figure className="social-showcase__visual social-showcase__visual--experience">
                <img
                  src={diningExperience}
                  alt="Muestra visual de experiencia gastronómica y lugares"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>EXPERIENCIAS</figcaption>
              </figure>
            </div>
          </div>
          <p className="instagram-section__note">
            Estas imágenes forman parte de la presentación visual del sitio; no se identifican como
            publicaciones descargadas de Instagram. El perfil oficial se abre en Instagram. Las
            publicaciones individuales se incorporarán al portafolio cuando se disponga de los
            archivos originales y sus permisos de uso.
          </p>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section className="manifesto">
          <div className="manifesto__inner section-wrap">
            <Eyebrow>UNA FILOSOFÍA DE CONTENIDO</Eyebrow>
            <h2>
              No se trata solo de
              <br />
              mostrar un producto.
              <br />
              <em>Se trata de hacer sentir algo.</em>
            </h2>
            <div className="manifesto__footer">
              <span>CREATIVIDAD HUMANA · NARRATIVA SOCIAL</span>
              <p>Autenticidad primero. Estrategia siempre.</p>
            </div>
          </div>
          <span className="manifesto__decor" aria-hidden="true">
            REAL
            <br />
            STORIES
          </span>
        </section>

        <section id="servicios" className="services section-wrap section-pad">
          <SectionHeading
            kicker="05 — QUÉ PODEMOS CREAR"
            title={
              <>
                Contenido para cada
                <br />
                <em>momento de tu marca.</em>
              </>
            }
            copy="Desde una primera impresión hasta una colaboración presencial, diseñamos el formato adecuado para tu mensaje, tu audiencia y tu campaña."
          />
          <div className="service-grid">
            {services.map(([number, title, desc, tag]) => (
              <article className="service-card" key={number}>
                <span className="service-card__number">{number}</span>
                <div className="service-card__icon">
                  {number === "01" ? (
                    <Clapperboard />
                  ) : number === "02" ? (
                    <Instagram />
                  ) : number === "03" ? (
                    <Sparkles />
                  ) : number === "04" ? (
                    <MessageCircle />
                  ) : number === "05" ? (
                    <Play />
                  ) : (
                    <ArrowUpRight />
                  )}
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
                <div className="service-card__bottom">
                  <span>{tag}</span>
                  <a href="#contacto" aria-label={"Cotizar " + title}>
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section className="pillars-section">
          <div className="section-wrap pillars-layout">
            <div>
              <Eyebrow>06 — LA DIFERENCIA</Eyebrow>
              <h2>
                La conexión es
                <br />
                parte de la <em>estrategia.</em>
              </h2>
              <p className="pillars-intro">
                El UGC funciona cuando el contenido se siente natural, el mensaje es claro y cada
                formato tiene un propósito.
              </p>
              <a href="#contacto" className="text-link">
                Hablemos de tu objetivo <ArrowUpRight size={15} />
              </a>
            </div>
            <div className="pillars-grid">
              {pillars.map(([title, desc], i) => (
                <article key={title}>
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="marcas" className="brands-section section-wrap section-pad">
          <div className="brands-section__head">
            <SectionHeading
              kicker="07 — COLABORACIONES"
              title={
                <>
                  Cada marca tiene
                  <br />
                  su propia <em>historia.</em>
                </>
              }
              copy="Colaboraciones registradas en distintos universos de marca. La inclusión identifica experiencia de trabajo y no implica un aval ni una opinión pública de la marca."
            />
            <span className="brands-count">
              10{" "}
              <small>
                marcas
                <br />
                registradas
              </small>
            </span>
          </div>
          <figure className="brands-collage">
            <img
              src={collaborationsImage}
              alt="Composición visual de colaboraciones y marcas incluidas en el portafolio de Valeria Bautista"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Registro visual de colaboraciones. La presencia de una marca no implica un aval ni un
              testimonio.
            </figcaption>
          </figure>
          <div className="brands-grid">
            {brands.map(([brand, category], i) => (
              <div className="brand-tile" key={brand}>
                <span className="brand-tile__number">{String(i + 1).padStart(2, "0")}</span>
                <strong>{brand}</strong>
                <small>{category}</small>
              </div>
            ))}
          </div>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section
          id="opiniones"
          className="feedback-section section-wrap section-pad"
          aria-labelledby="feedback-title"
        >
          <div className="feedback-heading">
            <div>
              <Eyebrow>08 — EXPERIENCIAS REALES</Eyebrow>
              <h2 id="feedback-title">
                La confianza se construye
                <br />
                <em>colaboración a colaboración.</em>
              </h2>
              <p>
                Opiniones de clientes y marcas, publicadas únicamente con autorización y revisión.
                No mostramos testimonios de ejemplo ni comentarios sin verificar.
              </p>
            </div>
            <div className="feedback-proof">
              <strong>{reviews.length.toString().padStart(2, "0")}</strong>
              <span>
                opiniones
                <br />
                aprobadas
              </span>
            </div>
          </div>
          {reviews.length > 0 ? (
            <div className="feedback-grid">
              {reviews.map((review) => (
                <article className="feedback-card" key={review.id}>
                  <div
                    className="feedback-card__stars"
                    aria-label={review.rating + " de 5 estrellas"}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        className={i < review.rating ? "is-filled" : ""}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <blockquote>“{review.comment}”</blockquote>
                  <div className="feedback-card__byline">
                    <strong>{review.client_name}</strong>
                    {review.brand_name && <span>{review.brand_name}</span>}
                    {review.role && <small>{review.role}</small>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="feedback-empty">
              <span className="feedback-empty__mark">VB</span>
              <div>
                <strong>El espacio para tu experiencia está abierto.</strong>
                <p>
                  Cuando una marca comparta su opinión y Valeria la autorice, aparecerá aquí. Las
                  opiniones se moderan para proteger la autenticidad y el consentimiento.
                </p>
              </div>
            </div>
          )}
          <details className="feedback-form-wrap">
            <summary>
              Compartir una experiencia de colaboración <ArrowDownRight size={15} />
            </summary>
            <form className="feedback-form" onSubmit={submitReview}>
              <div className="feedback-form__fields">
                <label>
                  Tu nombre *
                  <input
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={reviewForm.client_name}
                    onChange={(e) => setReviewForm({ ...reviewForm, client_name: e.target.value })}
                  />
                </label>
                <label>
                  Marca o empresa
                  <input
                    maxLength={100}
                    value={reviewForm.brand_name}
                    onChange={(e) => setReviewForm({ ...reviewForm, brand_name: e.target.value })}
                  />
                </label>
                <label>
                  Tu cargo (opcional)
                  <input
                    maxLength={100}
                    value={reviewForm.role}
                    onChange={(e) => setReviewForm({ ...reviewForm, role: e.target.value })}
                  />
                </label>
                <label>
                  Calificación
                  <select
                    value={reviewForm.rating}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                    }
                  >
                    <option value={5}>5 — Excelente</option>
                    <option value={4}>4 — Muy buena</option>
                    <option value={3}>3 — Buena</option>
                    <option value={2}>2 — Mejorable</option>
                    <option value={1}>1 — Necesita mejorar</option>
                  </select>
                </label>
              </div>
              <label>
                Tu opinión *
                <textarea
                  required
                  minLength={20}
                  maxLength={1200}
                  rows={4}
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                  placeholder="Cuéntanos sobre la comunicación, el proceso creativo o la colaboración (mínimo 20 caracteres)."
                />
              </label>
              <label className="feedback-consent">
                <input
                  type="checkbox"
                  required
                  checked={reviewForm.consent}
                  onChange={(e) => setReviewForm({ ...reviewForm, consent: e.target.checked })}
                />
                <span>
                  Autorizo a Valeria Bautista a revisar esta opinión y, si la aprueba, publicarla en
                  este portafolio con mi nombre y los datos de marca que proporcioné.
                </span>
              </label>
              <button className="button button--dark" type="submit" disabled={reviewBusy}>
                {reviewBusy ? "Enviando…" : "Enviar opinión para revisión"}{" "}
                <ArrowUpRight size={15} />
              </button>
              {reviewNotice && (
                <p className="feedback-notice" role="status">
                  {reviewNotice}
                </p>
              )}
            </form>
          </details>
          <p className="feedback-disclaimer">
            Las opiniones enviadas no se publican automáticamente. La presencia de una marca en la
            sección de colaboraciones no implica que haya emitido un testimonio o aval.
          </p>
        </section>

        <section className="process-section">
          <div className="section-wrap process-layout">
            <div>
              <Eyebrow>09 — CÓMO TRABAJAMOS</Eyebrow>
              <h2>
                Un proceso claro.
                <br />
                <em>Una colaboración fluida.</em>
              </h2>
              <p>
                La coordinación y la claridad son parte de una buena experiencia creativa. Alineamos
                expectativas desde el primer mensaje.
              </p>
            </div>
            <ol className="process-list">
              {[
                ["Brief", "Conocemos tu marca, audiencia, objetivo y entregables."],
                ["Propuesta", "Definimos formato, tiempos, presupuesto y derechos de uso."],
                ["Creación", "Desarrollamos el contenido según el concepto acordado."],
                ["Revisión", "Compartimos la pieza para revisión y ajustes pactados."],
                ["Entrega", "Entregamos los archivos y formatos definidos en la propuesta."],
              ].map(([title, desc], i) => (
                <li key={title}>
                  <span>0{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                  <Check size={17} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="tarifas" className="pricing-section section-wrap section-pad">
          <div className="pricing-intro">
            <Eyebrow>10 — PACKS Y TARIFAS</Eyebrow>
            <h2>
              Una buena idea
              <br />
              empieza con <em>claridad.</em>
            </h2>
            <p>
              Elige el formato para presentar tu producto, negocio o marca: historias, video,
              locución o una presencia creativa constante durante un año. El alcance y el calendario
              se acuerdan antes de iniciar.
            </p>
            <div className="pricing-footnote">
              <span className="pricing-footnote__asterisk">*</span>
              <span>
                Importes en pesos mexicanos. El Pack Anual VB cuesta $12,499 MXN por el periodo
                completo de 12 meses; no es una tarifa mensual. Las condiciones de publicación se
                confirman con la marca.
              </span>
            </div>
          </div>
          <div className="pricing-list">
            {prices.map((price, i) => (
              <article
                key={price.name}
                className={"price-card" + (price.featured ? " price-card--featured" : "")}
              >
                <div className="price-card__top">
                  <span>
                    {String(i + 1).padStart(2, "0")} / {price.note}
                  </span>
                  {price.badge && <span className="price-badge">{price.badge}</span>}
                </div>
                <div className="price-card__main">
                  <div className="price-card__intro">
                    <h3>{price.name}</h3>
                    <p className="price-card__detail">{price.detail}</p>
                  </div>
                  <p className="price-card__price">
                    <span>{price.price}</span>
                    <small>{price.suffix}</small>
                  </p>
                </div>
                <ul className="price-card__features">
                  {price.features.map((feature) => (
                    <li key={feature}>
                      <Check size={15} aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a
                  className="price-card__cta"
                  href="#contacto"
                  onClick={() => setForm((current) => ({ ...current, service: price.name }))}
                  aria-label={"Solicitar información de " + price.name}
                >
                  Consultar paquete <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>
          <p className="section-tamv-credit">
            TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
          </p>
        </section>

        <section className="contact-section" id="contacto">
          <div className="section-wrap contact-layout">
            <div className="contact-copy">
              <Eyebrow>11 — HAGAMOS CRECER TU MARCA</Eyebrow>
              <h2>
                Tu próxima campaña
                <br />
                puede empezar
                <br />
                <em>con una conversación.</em>
              </h2>
              <p>
                Cuéntame qué tienes en mente. Revisaremos los objetivos, el formato y los siguientes
                pasos para construir una propuesta adecuada para tu marca.
              </p>
              <div className="contact-direct">
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={17} />
                  <span>
                    <small>WHATSAPP</small>+
                    {(cmsSettings.contact_whatsapp || WHATSAPP).replace(/^/, "")}
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a href={"mailto:" + (cmsSettings.contact_email || EMAIL)}>
                  <Mail size={17} />
                  <span>
                    <small>CORREO</small>
                    {cmsSettings.contact_email || EMAIL}
                  </span>
                  <ArrowUpRight size={16} />
                </a>
                <a href={cmsSettings.instagram_url || INSTAGRAM} target="_blank" rel="noreferrer">
                  <Instagram size={17} />
                  <span>
                    <small>INSTAGRAM</small>@VALERIABTRU_OFICIAL
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
            <form
              className="brief-form"
              onSubmit={(event) => {
                event.preventDefault();
                if (!ready) return;
                if (!preparedBriefUrl) {
                  setPreparedBriefLink("");
                  setSubmitted(false);
                  return;
                }
                setPreparedBriefLink(preparedBriefUrl);
                setSubmitted(true);
                window.open(preparedBriefUrl, "_blank", "noopener,noreferrer");
              }}
            >
              <div className="brief-form__head">
                <span>BRIEF DE COLABORACIÓN</span>
                <span>01 — 05</span>
              </div>
              <h3>Cuéntame sobre tu proyecto.</h3>
              <p>Los campos marcados con * son obligatorios.</p>
              <label>
                Tu nombre *
                <input
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Nombre y apellido"
                />
              </label>
              <label>
                Marca o agencia *
                <input
                  autoComplete="organization"
                  required
                  value={form.brand}
                  onChange={(event) => setForm({ ...form, brand: event.target.value })}
                  placeholder="Nombre de tu marca"
                />
              </label>
              <label>
                Correo de contacto *
                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="nombre@empresa.com"
                />
              </label>
              <div className="brief-form__row">
                <label>
                  Servicio de interés
                  <select
                    value={form.service}
                    onChange={(event) => setForm({ ...form, service: event.target.value })}
                  >
                    {[
                      "STORY Pack",
                      "Pack VB Premium",
                      "Pack Voiceover",
                      "Pack Anual VB",
                      "Collab & eventos",
                      "Microinfluencer",
                      "Trending videos",
                      "Proyecto personalizado",
                    ].map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Fecha estimada
                  <input
                    type="date"
                    value={form.date}
                    onChange={(event) => setForm({ ...form, date: event.target.value })}
                  />
                </label>
              </div>
              <label>
                Objetivo y detalles
                <textarea
                  rows={3}
                  value={form.details}
                  onChange={(event) => setForm({ ...form, details: event.target.value })}
                  placeholder="¿Qué te gustaría crear? ¿Qué objetivo tiene la campaña?"
                />
              </label>
              <label>
                Enlaces de referencia
                <input
                  type="url"
                  value={form.reference}
                  onChange={(event) => setForm({ ...form, reference: event.target.value })}
                  placeholder="https://… (brief, producto, moodboard o campaña)"
                />
              </label>
              <button className="button button--dark brief-form__submit" type="submit">
                Enviar brief por WhatsApp <ArrowUpRight size={17} />
              </button>
              {submitted && (
                <div className="form-feedback" role="status">
                  <p>Brief preparado. Si WhatsApp no se abre automáticamente, utiliza el enlace siguiente. Revisa y envía el mensaje manualmente; el sitio no lo envía por ti.</p>
                  {preparedBriefLink && (
                    <a href={preparedBriefLink} target="_blank" rel="noreferrer">Abrir mensaje preparado en WhatsApp <ArrowUpRight size={14} /></a>
                  )}
                </div>
              )}
              <p className="form-privacy">
                Tus datos se utilizan para responder esta solicitud. El formulario prepara un
                mensaje en WhatsApp; no almacena información en este sitio.
              </p>
            </form>
            <p className="section-tamv-credit">
              TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-footer__top">
          <ValeriaBrand footer />
          <p>Historias reales. Conexiones que importan.</p>
          <a href="#inicio" className="back-top">
            VOLVER ARRIBA ↑
          </a>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Valeria Bautista · Sitio web oficial</span>
          <span className="tamv-credit">
            Desarrollado con cariño para la mejor Creadora UGC & Estratega de Contenido en CDMX de
            TAMV ONLINE NETWORK — Anubis Villaseñor, CEO Fundador TAMV ONLINE
          </span>
          <a href={cmsSettings.instagram_url || INSTAGRAM} target="_blank" rel="noreferrer">
            Instagram <ArrowUpRight size={12} />
          </a>
        </div>
        <div className="site-footer__signature">
          <TamvSignature />
          <p>
            Tecnología creada por TAMV ONLINE NETWORK
            <br />
            <strong>Orgullosamente Realmontenses.</strong>
          </p>
        </div>
      </footer>

      {activeWork && (
        <div
          className="work-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeWork.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveWork(null);
          }}
        >
          <button
            className="work-modal__close"
            onClick={() => setActiveWork(null)}
            aria-label="Cerrar muestra"
          >
            <X />
          </button>
          <div className="work-modal__content">
            {activeWork.mediaType === "video" && activeWork.mediaUrl ? (
              <video
                src={activeWork.mediaUrl}
                poster={activeWork.img || undefined}
                controls
                playsInline
                preload="metadata"
              />
            ) : activeWork.mediaType === "audio" && activeWork.mediaUrl ? (
              <div className="work-modal__audio">
                <span className="audio-cover">
                  <span>VOICE</span>
                  <strong>UGC</strong>
                  <small>VALERIA BAUTISTA</small>
                </span>
                <audio src={activeWork.mediaUrl} controls preload="metadata">
                  {"Tu navegador no admite audio HTML5."}
                </audio>
              </div>
            ) : (
              <img src={activeWork.img} alt={"Muestra visual: " + activeWork.title} />
            )}
            <div>
              <Eyebrow>
                {activeWork.niche} · {activeWork.format}
              </Eyebrow>
              <h2>{activeWork.title}</h2>
              <p>{activeWork.note}</p>
              <p className="work-modal__disclaimer">
                Muestra visual de portafolio. El alcance, las condiciones de publicación y los
                derechos de uso se confirman en cada propuesta.
              </p>
              <a
                className="button button--dark"
                href="#contacto"
                onClick={() => setActiveWork(null)}
              >
                Crear algo para mi marca <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
