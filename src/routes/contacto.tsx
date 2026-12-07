import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Instagram, Mail, MessageCircle } from "lucide-react";
import { SiteFrame, SitePageHeading, SectionLabel } from "@/components/SiteChrome";
import { useSiteSettings } from "@/hooks/use-site-settings";
import { buildCollaborationBriefUrl, buildWhatsAppUrl, normalizeWhatsAppNumber } from "@/lib/whatsapp";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto y brief de colaboración | Valeria Bautista" },
      {
        name: "description",
        content:
          "Solicita una cotización UGC y comparte tu brief directamente con Valeria Bautista por WhatsApp.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const settings = useSiteSettings();
  const [form, setForm] = useState({
    name: "",
    brand: "",
    email: "",
    service: "Pack VB Premium",
    date: "",
    objective: "",
    reference: "",
  });
  const [messageUrl, setMessageUrl] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const service = params.get("service");
    const brand = params.get("brand");
    if (service) setForm((current) => ({ ...current, service: service.slice(0, 100) }));
    if (brand) setForm((current) => ({ ...current, brand: brand.slice(0, 100) }));
  }, []);

  const phone = (settings.contact_whatsapp || "525633440621").replace(/\D/g, "");
  const email = settings.contact_email || "valeriabtru@gmail.com";
  const instagram = settings.instagram_url || "https://www.instagram.com/valeriabtru_oficial/";

  function submitBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      "Hola Valeria, me gustaría solicitar una propuesta de colaboración UGC.",
      "Nombre: " + form.name.trim(),
      "Marca/empresa: " + form.brand.trim(),
      "Correo: " + form.email.trim(),
      "Servicio de interés: " + form.service,
      "Fecha estimada: " + (form.date || "Por definir"),
      "Objetivo y detalles: " + (form.objective.trim() || "Por conversar"),
      "Referencias: " + (form.reference.trim() || "No compartidas"),
    ].join("\n");
    const url = "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);
    setMessageUrl(url);
    setNotice(
      "El brief está preparado. Revisa el mensaje en WhatsApp y envíalo manualmente; el sitio no lo envía por ti ni almacena el formulario.",
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <SiteFrame settings={settings}>
      <SitePageHeading
        eyebrow="CONTACTO · INICIEMOS UNA COLABORACIÓN"
        title={
          <>
            Tu próxima campaña
            <br />
            <em>empieza aquí.</em>
          </>
        }
        lead="Comparte la idea, el producto o la experiencia que quieres comunicar. El formulario prepara un mensaje para WhatsApp, para que puedas revisar el contenido antes de enviarlo."
      />
      <section className="ugc-page-section ugc-contact-section">
        <div className="ugc-page-section__inner ugc-contact-layout">
          <aside className="ugc-contact-aside">
            <SectionLabel>CONTACTO DIRECTO</SectionLabel>
            <h2>
              Hablemos de <em>tu objetivo.</em>
            </h2>
            <p>
              Una buena propuesta empieza por entender la necesidad de tu marca y el contexto de la
              campaña.
            </p>
            <a href={"https://wa.me/" + phone} target="_blank" rel="noreferrer">
              <MessageCircle size={19} />
              <span>
                <small>WHATSAPP</small>+{phone}
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a href={"mailto:" + email}>
              <Mail size={19} />
              <span>
                <small>CORREO</small>
                {email}
              </span>
              <ArrowUpRight size={15} />
            </a>
            <a href={instagram} target="_blank" rel="noreferrer">
              <Instagram size={19} />
              <span>
                <small>INSTAGRAM</small>@valeriabtru_oficial
              </span>
              <ArrowUpRight size={15} />
            </a>
          </aside>
          <div className="ugc-contact-form-wrap">
            <SectionLabel>BRIEF DE COLABORACIÓN</SectionLabel>
            <h2>
              Cuéntame <em>lo esencial.</em>
            </h2>
            <form className="ugc-form" onSubmit={submitBrief}>
              <div className="ugc-form__grid">
                <label>
                  Tu nombre *
                  <input
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Nombre y apellido"
                  />
                </label>
                <label>
                  Marca o empresa *
                  <input
                    required
                    autoComplete="organization"
                    maxLength={100}
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    placeholder="Nombre de la marca"
                  />
                </label>
                <label>
                  Correo de contacto *
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={180}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="nombre@empresa.com"
                  />
                </label>
                <label>
                  Servicio de interés
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {![
                      "STORY Pack",
                      "Pack VB Premium",
                      "Pack Voiceover",
                      "Pack Anual VB",
                      "Videos UGC",
                      "Stories estratégicas",
                      "Collabs & eventos",
                      "Proyecto personalizado",
                    ].includes(form.service) && (
                      <option value={form.service}>{form.service}</option>
                    )}
                    {[
                      "STORY Pack",
                      "Pack VB Premium",
                      "Pack Voiceover",
                      "Pack Anual VB",
                      "Videos UGC",
                      "Stories estratégicas",
                      "Collabs & eventos",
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
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </label>
                <label>
                  Enlace de referencia
                  <input
                    type="url"
                    maxLength={500}
                    value={form.reference}
                    onChange={(e) => setForm({ ...form, reference: e.target.value })}
                    placeholder="https://…"
                  />
                </label>
              </div>
              <label>
                Objetivo y detalles
                <textarea
                  rows={5}
                  maxLength={2000}
                  value={form.objective}
                  onChange={(e) => setForm({ ...form, objective: e.target.value })}
                  placeholder="¿Qué quieres comunicar, a quién y en qué canal?"
                />
              </label>
              <button type="submit" className="ugc-button">
                Preparar brief en WhatsApp <ArrowUpRight size={16} />
              </button>
              {notice && (
                <p className="ugc-status" role="status">
                  {notice}
                </p>
              )}
              {messageUrl && (
                <p>
                  <a className="ugc-inline-link" href={messageUrl} target="_blank" rel="noreferrer">
                    Volver a abrir el mensaje preparado <ArrowUpRight size={14} />
                  </a>
                </p>
              )}
              <p className="ugc-form__privacy">
                Los datos se convierten en texto para WhatsApp al enviar el formulario. Este sitio
                no los guarda ni los envía automáticamente.
              </p>
            </form>
          </div>
        </div>
      </section>
    </SiteFrame>
  );
}
