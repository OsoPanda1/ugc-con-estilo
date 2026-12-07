import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Camera,
  Check,
  Eye,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import creatorMilestone from "@/assets/490293620_4851377208420946_9162258111814359330_n.jpg";
import diningExperience from "@/assets/912123531_1558136059668445_6452452086758539328_n.jpg";
import creatorPortrait from "@/assets/754307007_122093382585414264_5046662048824482160_n.jpg";
import hairExperience from "@/assets/Screenshot_20261206171948.png";
import lifestyleExperience from "@/assets/Screenshot_20261206172117.png";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/sobre-mi")({
  head: () => ({
    meta: [
      { title: "Sobre Valeria Bautista | Estrategia creativa y UGC" },
      {
        name: "description",
        content:
          "Conoce la misión, visión, objetivos y metodología de Valeria Bautista: estrategia creativa, storytelling y contenido UGC para marcas en Ciudad de México.",
      },
      { name: "theme-color", content: "#07070a" },
    ],
  }),
  component: AboutPage,
});

const principles = [
  {
    number: "01",
    title: "Autenticidad con intención",
    description:
      "La pieza conserva una voz humana y un contexto creíble; la creatividad parte de lo que hace valioso al producto, no de promesas artificiales.",
  },
  {
    number: "02",
    title: "Estrategia antes de grabar",
    description:
      "Cada formato se define a partir de la audiencia, el canal, el objetivo y el siguiente paso que la marca quiere facilitar.",
  },
  {
    number: "03",
    title: "Estética al servicio del mensaje",
    description:
      "Encuadre, luz, ritmo, texto y sonido trabajan juntos para hacer la historia clara, atractiva y coherente con la identidad de marca.",
  },
  {
    number: "04",
    title: "Claridad en cada acuerdo",
    description:
      "Entregables, calendario, revisiones, derechos de uso e inversión se acuerdan antes de producir para evitar expectativas ambiguas.",
  },
];

const objectives = [
  {
    number: "01",
    title: "Captar y sostener la atención",
    description:
      "Desarrollar aperturas visuales, guiones concisos y ritmo narrativo pensados para el formato y el comportamiento de cada plataforma.",
  },
  {
    number: "02",
    title: "Construir confianza",
    description:
      "Traducir los atributos y beneficios reales de una marca en demostraciones y experiencias que la audiencia pueda comprender.",
  },
  {
    number: "03",
    title: "Facilitar la siguiente acción",
    description:
      "Incorporar mensajes y llamadas a la acción coherentes con la campaña: conocer, guardar, visitar, preguntar o comprar.",
  },
];

const methodology = [
  {
    number: "01",
    title: "Diagnóstico y guionización",
    description:
      "Alineamos objetivos comerciales, público, propuesta de valor, ángulos narrativos, hooks y referencias visuales antes de definir la pieza.",
    tag: "ESTRATEGIA",
  },
  {
    number: "02",
    title: "Producción con dirección estética",
    description:
      "La grabación y edición priorizan una narrativa orgánica, una presentación cuidada y un ritmo coherente con el canal y la identidad de la marca.",
    tag: "CREACIÓN",
  },
  {
    number: "03",
    title: "Entrega y claridad operativa",
    description:
      "Confirmamos formatos, fechas, rondas de ajuste y licencias de uso. La pauta, el whitelisting, la exclusividad y los derechos adicionales se pactan expresamente.",
    tag: "CONFIANZA",
  },
];

function AboutPage() {
  const settings = useSiteSettings();

  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="ESTRATEGIA CREATIVA & UGC · CDMX"
        title={
          <>
            Autenticidad que conecta.
            <br />
            <em>Contenido diseñado para convertir.</em>
          </>
        }
        lead="Soy Valeria Bautista, estratega de contenido y creadora UGC en Ciudad de México. Transformo propuestas de valor en piezas audiovisuales con dirección estética, narrativa persuasiva y un objetivo claro para cada canal."
      />

      <section className="ugc-page-section ugc-about-profile-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-about-profile-grid">
            <div className="ugc-about-photo-composition">
              <figure className="ugc-about-photo-main">
                <img
                  src={creatorPortrait}
                  alt="Retrato de Valeria Bautista, creadora UGC y estratega de contenido"
                  fetchPriority="high"
                  decoding="async"
                />
                <figcaption>
                  <span className="ugc-about-photo-caption__eyebrow">UGC & BRAND STORYTELLING</span>
                  <strong>Valeria Bautista</strong>
                  <span>Ciudad de México · CDMX</span>
                </figcaption>
              </figure>
              <figure className="ugc-about-photo-detail ugc-about-photo-detail--hair">
                <img
                  src={hairExperience}
                  alt="Valeria en una experiencia de cuidado capilar, vista desde atrás"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>BEAUTY · CUIDADO PERSONAL</figcaption>
              </figure>
              <figure className="ugc-about-photo-detail ugc-about-photo-detail--lifestyle">
                <img
                  src={lifestyleExperience}
                  alt="Fotografía lifestyle de Valeria durante un momento cotidiano"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>LIFESTYLE · VIDA REAL</figcaption>
              </figure>
            </div>

            <div className="ugc-about-profile-copy">
              <SectionLabel>MI ENFOQUE</SectionLabel>
              <h2>
                No solo creo videos; diseño <em>activos digitales para tu marca.</em>
              </h2>
              <p className="ugc-about-profile-lead">
                El contenido funciona mejor cuando une una historia relevante con una intención
                definida. Por eso, cada proyecto comienza entendiendo la audiencia, la propuesta de
                valor y el canal donde vivirá la pieza: TikTok, Reels, historias o medios pagados.
              </p>
              <p>
                Combino una narrativa cercana con decisiones visuales conscientes —encuadre, luz,
                ritmo, sonido y mensaje— para que la comunicación se sienta nativa, fortalezca la
                confianza y dé a la audiencia una razón clara para continuar.
              </p>
              <div className="ugc-about-signal-list">
                <span><Check size={15} /> Narrativa adaptada al canal</span>
                <span><Check size={15} /> Dirección visual cuidada</span>
                <span><Check size={15} /> Entregables y derechos definidos</span>
              </div>
              <div className="ugc-about-profile-actions">
                <a className="ugc-button" href="/contacto?service=Proyecto%20personalizado">
                  Solicitar Media Kit y Tarifas <ArrowUpRight size={17} />
                </a>
                <a className="ugc-inline-link" href="/tarifas">
                  Explorar paquetes <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="ugc-about-photo-ribbon" aria-label="Momentos del recorrido visual de Valeria">
            <figure>
              <img
                src={diningExperience}
                alt="Valeria durante una experiencia gastronómica"
                loading="lazy"
                decoding="async"
              />
              <figcaption><span>01</span> Gastronomía & experiencias</figcaption>
            </figure>
            <figure>
              <img
                src={creatorMilestone}
                alt="Valeria en un momento personal de su recorrido"
                loading="lazy"
                decoding="async"
              />
              <figcaption><span>02</span> La persona detrás de la historia</figcaption>
            </figure>
            <div className="ugc-about-photo-ribbon-copy">
              <Sparkles size={19} />
              <p>Contenido cercano, mirada editorial y una colaboración construida con intención.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ugc-page-section ugc-about-purpose-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>PROPÓSITO Y DIRECCIÓN</SectionLabel>
              <h2>
                Una visión clara.
                <br />
                <em>Un trabajo con intención.</em>
              </h2>
            </div>
            <p>
              Creatividad y estrategia no compiten: se complementan para construir piezas con un
              propósito claro, un proceso transparente y un lugar definido dentro de la campaña.
            </p>
          </div>

          <div className="ugc-about-purpose-grid">
            <article className="ugc-about-purpose-card ugc-about-purpose-card--mission">
              <span className="ugc-about-purpose-icon"><Target size={23} strokeWidth={1.5} /></span>
              <p className="ugc-eyebrow">MISIÓN</p>
              <h3>Convertir propuestas de valor en historias que conectan.</h3>
              <p>
                Crear contenido UGC y narrativas audiovisuales honestas, atractivas y estratégicas
                que ayuden a las marcas a explicar lo que ofrecen, conectar con personas reales y
                apoyar objetivos concretos de comunicación y negocio.
              </p>
            </article>
            <article className="ugc-about-purpose-card ugc-about-purpose-card--vision">
              <span className="ugc-about-purpose-icon"><Eye size={23} strokeWidth={1.5} /></span>
              <p className="ugc-eyebrow">VISIÓN</p>
              <h3>Ser una aliada creativa confiable para marcas que quieren crecer con autenticidad.</h3>
              <p>
                Construir relaciones de colaboración a largo plazo mediante contenido relevante,
                criterio visual, adaptación a distintos canales y una forma de trabajar que combine
                cercanía humana con estándares profesionales.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="ugc-page-section ugc-about-objectives-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>OBJETIVOS DE COMUNICACIÓN</SectionLabel>
              <h2>
                Cada pieza necesita
                <br />
                <em>un para qué.</em>
              </h2>
            </div>
            <p>
              El contenido se diseña para contribuir a metas definidas con la marca. El desempeño
              final depende también de la oferta, la audiencia, la distribución y la experiencia de
              compra; no se prometen resultados o retornos garantizados.
            </p>
          </div>
          <div className="ugc-about-objectives-grid">
            {objectives.map((item) => (
              <article key={item.number} className="ugc-about-objective-card">
                <span className="ugc-about-card-number">{item.number}</span>
                <span className="ugc-about-objective-icon">
                  {item.number === "01" ? <Camera size={21} /> : item.number === "02" ? <ShieldCheck size={21} /> : <ArrowUpRight size={21} />}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="ugc-about-objective-rule" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ugc-page-section ugc-about-method-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>METODOLOGÍA DE COLABORACIÓN</SectionLabel>
              <h2>
                Una idea bien dirigida.
                <br />
                <em>Un proceso que da confianza.</em>
              </h2>
            </div>
          </div>
          <div className="ugc-about-method-grid">
            {methodology.map((step) => (
              <article key={step.number} className="ugc-about-method-card">
                <div className="ugc-about-method-top">
                  <span>{step.number}</span>
                  <span>{step.tag}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <div className="ugc-about-operating-note">
            <ShieldCheck size={19} />
            <p>
              <strong>Transparencia profesional.</strong> Las métricas de campaña, las licencias de
              uso, la pauta y las condiciones comerciales se revisan con la marca y se documentan
              cuando forman parte del alcance acordado.
            </p>
          </div>
        </div>
      </section>

      <section className="ugc-page-section ugc-about-principles-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>PRINCIPIOS DE TRABAJO</SectionLabel>
              <h2>
                El estándar detrás
                <br />
                <em>de cada entrega.</em>
              </h2>
            </div>
          </div>
          <div className="ugc-about-principles-grid">
            {principles.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="ugc-about-final-cta">
            <div className="ugc-about-final-cta__copy">
              <SectionLabel>HAGAMOS EQUIPO</SectionLabel>
              <h2>
                Tu marca tiene algo que decir.
                <br />
                <em>Construyamos una historia que se recuerde.</em>
              </h2>
              <p>
                Comparte el objetivo de tu campaña y definamos el formato, los entregables y el
                alcance más adecuados para tu marca.
              </p>
            </div>
            <div className="ugc-about-final-cta__actions">
              <a className="ugc-button" href="/contacto?service=Proyecto%20personalizado">
                Preparar mi brief <ArrowUpRight size={17} />
              </a>
              <a className="ugc-inline-link" href="/tarifas">
                Ver tarifas y paquetes <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
