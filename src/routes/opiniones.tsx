import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { cms } from "@/lib/cms-client";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";

export const Route = createFileRoute("/opiniones")({
  head: () => ({
    meta: [
      { title: "Opiniones de clientes y marcas | Valeria Bautista" },
      {
        name: "description",
        content: "Experiencias de colaboración publicadas con autorización y revisión previa.",
      },
    ],
  }),
  component: FeedbackPage,
});

type ClientFeedback = {
  id: string;
  client_name: string;
  brand_name: string | null;
  role: string | null;
  comment: string;
  rating: number;
};
const emptyForm = {
  client_name: "",
  brand_name: "",
  role: "",
  comment: "",
  rating: 5,
  consent: false,
};

function FeedbackPage() {
  const settings = useSiteSettings();
  const [feedback, setFeedback] = useState<ClientFeedback[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!cms) {
      setLoadError(
        "El CMS todavía no está configurado. Las opiniones no se simulan ni se completan con testimonios inventados.",
      );
      return;
    }
    let active = true;
    void Promise.resolve(
      cms
        .from("client_feedback")
        .select("id,client_name,brand_name,role,comment,rating")
        .eq("approved", true)
        .eq("published", true)
        .order("created_at", { ascending: false })
        .limit(24),
    )
      .then(({ data, error }) => {
        if (!active) return;
        if (error)
          setLoadError(
            "No fue posible consultar las opiniones publicadas. El formulario permanece disponible si la base de datos permite recibir envíos.",
          );
        else if (data) setFeedback(data as ClientFeedback[]);
      })
      .catch(() => {
        if (active) setLoadError("No fue posible conectarse al sistema de opiniones.");
      });
    return () => {
      active = false;
    };
  }, []);

  async function submitFeedback(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cms) {
      setNotice(
        "El envío de opiniones no está habilitado hasta configurar el CMS. Puedes contactar directamente a Valeria.",
      );
      return;
    }
    if (!form.consent || form.comment.trim().length < 20) {
      setNotice("Autoriza la revisión/publicación y escribe al menos 20 caracteres.");
      return;
    }
    setBusy(true);
    setNotice("");
    try {
      const { error } = await cms.from("client_feedback").insert({
        client_name: form.client_name.trim().slice(0, 80),
        brand_name: form.brand_name.trim().slice(0, 100) || null,
        role: form.role.trim().slice(0, 100) || null,
        comment: form.comment.trim().slice(0, 1200),
        rating: Math.min(5, Math.max(1, form.rating)),
        consent_to_publish: form.consent,
        approved: false,
        published: false,
      });
      if (error) {
        setNotice(
          "No se pudo enviar la opinión. Comprueba que la migración client_feedback y las políticas RLS estén activas.",
        );
        return;
      }
      setForm(emptyForm);
      setNotice(
        "Opinión recibida. Solo será visible después de la revisión y aprobación explícita de Valeria.",
      );
    } catch {
      setNotice("Falló la conexión al enviar la opinión. No se ha publicado ningún comentario.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="OPINIONES · EXPERIENCIAS REALES"
        title={
          <>
            La confianza crece
            <br />
            <em>colaboración a colaboración.</em>
          </>
        }
        lead="Las opiniones se muestran únicamente con consentimiento y aprobación. No se inventan reseñas, calificaciones ni declaraciones atribuidas a las marcas del portafolio."
      />
      <section className="ugc-page-section">
        <div className="ugc-page-section__inner">
          <div className="ugc-section-heading">
            <div>
              <SectionLabel>TESTIMONIOS VERIFICADOS</SectionLabel>
              <h2>
                Voces reales, <em>con permiso.</em>
              </h2>
            </div>
            <span className="ugc-counter">
              {String(feedback.length).padStart(2, "0")} PUBLICADAS
            </span>
          </div>
          {loadError && (
            <p className="ugc-status" role="status">
              {loadError}
            </p>
          )}
          {feedback.length ? (
            <div className="ugc-feedback-grid">
              {feedback.map((item) => (
                <article className="ugc-feedback-card" key={item.id}>
                  <div
                    className="ugc-feedback-card__rating"
                    aria-label={item.rating + " de 5 estrellas"}
                  >
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} size={15} fill={i < item.rating ? "currentColor" : "none"} />
                    ))}
                  </div>
                  <blockquote>“{item.comment}”</blockquote>
                  <div className="ugc-feedback-card__byline">
                    <strong>{item.client_name}</strong>
                    {item.brand_name && <span>{item.brand_name}</span>}
                    {item.role && <small>{item.role}</small>}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ugc-empty-state">
              <span className="ugc-empty-state__monogram">VB</span>
              <div>
                <h3>Este espacio está abierto a las experiencias de clientes.</h3>
                <p>
                  Cuando exista una opinión autorizada y aprobada, se mostrará aquí. No se utilizan
                  reseñas de muestra.
                </p>
              </div>
            </div>
          )}
          <div className="ugc-feedback-form-panel">
            <div className="ugc-section-heading">
              <div>
                <SectionLabel>COMPARTIR UNA EXPERIENCIA</SectionLabel>
                <h2>
                  Cuéntanos cómo <em>te fue.</em>
                </h2>
              </div>
            </div>
            <form className="ugc-form" onSubmit={submitFeedback}>
              <div className="ugc-form__grid">
                <label>
                  Nombre completo *
                  <input
                    required
                    maxLength={80}
                    autoComplete="name"
                    value={form.client_name}
                    onChange={(e) => setForm({ ...form, client_name: e.target.value })}
                  />
                </label>
                <label>
                  Marca o empresa
                  <input
                    maxLength={100}
                    autoComplete="organization"
                    value={form.brand_name}
                    onChange={(e) => setForm({ ...form, brand_name: e.target.value })}
                  />
                </label>
                <label>
                  Cargo (opcional)
                  <input
                    maxLength={100}
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                  />
                </label>
                <label>
                  Calificación
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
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
                  rows={5}
                  value={form.comment}
                  onChange={(e) => setForm({ ...form, comment: e.target.value })}
                  placeholder="Describe la comunicación, el proceso creativo o el resultado de la colaboración."
                />
              </label>
              <label className="ugc-consent">
                <input
                  type="checkbox"
                  required
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                />
                <span>
                  Autorizo a Valeria Bautista a revisar esta opinión y, si la aprueba, publicarla en
                  el portafolio con el nombre y los datos de marca que proporcioné.
                </span>
              </label>
              <button className="ugc-button" type="submit" disabled={busy}>
                {busy ? "Enviando…" : "Enviar opinión para revisión"} <ArrowUpRight size={16} />
              </button>
              {notice && (
                <p role="status" className="ugc-status">
                  {notice}
                </p>
              )}
            </form>
          </div>
          <p className="ugc-disclaimer">
            Las opiniones nuevas se guardan como pendientes y no se publican automáticamente. No
            compartas información confidencial dentro de un comentario.
          </p>
        </div>
      </section>
    </SiteFrame>
  );
}
