import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import portrait from "@/assets/portrait.jpg.asset.json";
import p1 from "@/assets/p1.jpg.asset.json";
import p2 from "@/assets/p2.jpg.asset.json";
import p3 from "@/assets/p3.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Valeria Montero — Creadora UGC & Estrategia de Conversión" },
      { name: "description", content: "Contenido UGC auténtico que convierte: videos y fotos para TikTok Ads, Instagram Reels y e-commerce." },
    ],
  }),
  component: Index,
});

const WHATSAPP = "520000000000";
const EMAIL = "hola@valeriamontero.com";

const nav = [
  ["Portafolio", "#portafolio"],
  ["Servicios", "#servicios"],
  ["Resultados", "#resultados"],
  ["Proceso", "#proceso"],
  ["Tarifas", "#tarifas"],
];

const works = [
  { img: p1.url, niche: "Belleza", format: "TikTok Ads", title: "Rutina nocturna real", hook: "“Probé 12 sérums antes de encontrar este…”", stats: ["76% Hook", "4.1% CTR", "4.6x ROAS"] },
  { img: p2.url, niche: "Tecnología", format: "Unboxing", title: "Unboxing táctil", hook: "“Esto llegó hoy y cambió mi escritorio.”", stats: ["71% Hook", "3.9% CTR", "+190% Conv."] },
  { img: p3.url, niche: "Gastronomía", format: "Instagram Reels", title: "Ritual de café", hook: "“El café que me hizo dejar la cafetería.”", stats: ["68% Hook", "3.4% CTR", "3.8x ROAS"] },
];

const services = [
  ["Anuncios Paid Social", "Estructura Hook + Problema + Demostración + CTA para bajar tu CPA en Meta y TikTok Ads.", "3 variantes de hook"],
  ["Unboxing & Primeras Impresiones", "Estética editorial y experiencia sensorial que elevan el valor percibido de tu empaque.", "Ideal para lanzamientos"],
  ["Reseñas & Prueba Social", "Testimoniales genuinos que eliminan objeciones y construyen confianza inmediata.", "Alta conversión"],
  ["Tutoriales & Cómo Usarlo", "Demostraciones claras que muestran beneficios reales en escenarios cotidianos.", "Retención y educación"],
  ["Fotografía Lifestyle", "Sets en alta resolución con luz natural, listos para fichas, email y carruseles.", "RAW + editadas"],
  ["Guiones & Hooks A/B", "Investigación de reseñas y ángulos de dolor antes de encender la cámara.", "Basado en datos"],
];

const metrics = [
  ["3.8%", "CTR promedio", "+210% sobre benchmark"],
  ["4.2x", "ROAS en campañas", "Escalamiento en Meta Ads"],
  ["72%", "Hook rate (3s)", "Retención inicial auditada"],
  ["−38%", "Reducción de CPA", "Menor costo por adquisición"],
];

const cases = [
  { tag: "Skincare DTC · TikTok Spark Ads", title: "Aura Botanicals: de fatiga creativa a 4.6x ROAS en 21 días", body: "Paquete de 4 videos “Rutina nocturna real sin filtros” con 3 variantes de gancho. El anuncio principal superó 680,000 alcances con un CTR de 4.1%.", kpis: [["4.6x", "ROAS directo"], ["−41%", "Costo por compra"], ["76%", "Thumb-stop"]] },
  { tag: "Tech & Productividad · Meta Reels", title: "Kinetic Labs: +190% conversiones en página de producto", body: "Unboxing táctil y demostración comparativa de 35 segundos, integrada en retargeting y en el carrusel principal del e-commerce.", kpis: [["+190%", "Conversión web"], ["3.9%", "CTR en Reels"], ["48h", "Entrega"]] },
];

const steps = [
  ["Brief & Objetivos", "Alineamos público, propuesta de valor, tono visual y KPIs."],
  ["Guion & Hooks", "Guion con 3 opciones de gancho para tu validación previa."],
  ["Grabación 4K", "Locaciones reales, iluminación estética, B-roll y audio limpio."],
  ["Edición Nativa", "Cortes de alta retención y subtítulos dinámicos, con y sin texto."],
  ["Entrega & Ajustes", "Carpeta organizada con 1 ronda de revisión incluida."],
];

const plans = [
  { tier: "Básico · Validación", name: "Pack Testeo Inicial", price: "$4,500", unit: "MXN", desc: "Para probar un producto estrella con creatividad nativa de alta calidad.", items: ["1 video UGC vertical (15–45s)", "2 variantes de hook", "Guion estratégico + investigación", "Versión editada + limpia", "1 ronda de revisión"], cta: "Seleccionar paquete" },
  { tier: "Pro · Performance", name: "Pack Escalamiento Ads", price: "$11,800", unit: "MXN", desc: "Para equipos de media buying que testean múltiples ángulos.", items: ["3 videos UGC (distintos ángulos)", "9 combinaciones (3 hooks por video)", "5 fotografías lifestyle", "B-roll crudo incluido", "Entrega prioritaria en 4 días"], cta: "Cotizar Pack Pro", featured: true },
  { tier: "Mensual · Retainer", name: "Partner Creativo Mensual", price: "$24,500", unit: "MXN / mes", desc: "Creativos frescos cada semana para evitar fatiga y sostener tu ROAS.", items: ["8 videos UGC al mes", "12 fotografías editoriales", "Análisis de métricas quincenal", "Derechos Paid Ads todo el mes", "Canal directo Slack / WhatsApp"], cta: "Aplicar a Retainer" },
];

const testimonials = [
  ["El primer video superó en 48 horas a nuestros anuncios de estudio más caros. Entiende cómo hablarle al consumidor sin sonar a comercial.", "Sofía Villalobos", "Head of Growth · Aura Botanicals"],
  ["Puntualidad impecable, calidad 4K real y guiones listos para A/B testing. Redujimos nuestro CPA casi 40% este trimestre.", "Carlos Mendoza", "Paid Media Lead · Kinetic Labs"],
  ["Su estética limpia y natural elevó toda nuestra presencia en Reels. Ahora trabajamos en esquema mensual.", "Mariana Ríos", "Fundadora · Vela Home Studio"],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold">{children}</p>;
}

function Phone({ img, children, eager }: { img: string; children?: React.ReactNode; eager?: boolean }) {
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-[2.25rem] border-[7px] border-ink bg-ink shadow-[0_30px_60px_-15px_color-mix(in_oklab,var(--ink)_35%,transparent)] transition-transform duration-500 hover:-translate-y-1.5">
      <div className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
      <img src={img} alt="" loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover" />
      {children}
    </div>
  );
}

function Index() {
  const [filter, setFilter] = useState("Todos");
  const [form, setForm] = useState({ name: "", brand: "", email: "", plan: "Pack Testeo Inicial", details: "" });
  const shown = filter === "Todos" ? works : works.filter((w) => w.niche === filter);
  const msg = `Hola Valeria, soy ${form.name} de ${form.brand} (${form.email}). Me interesa: ${form.plan}. ${form.details}`;
  const valid = form.name && form.brand && form.email;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-serif text-sm text-ink-foreground">VM</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg">Valeria Montero</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground">UGC & Performance Studio</span>
            </span>
          </a>
          <nav className="hidden gap-8 text-sm md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>)}
          </nav>
          <a href="#contacto" className="rounded-full bg-ink px-5 py-2.5 text-sm text-ink-foreground transition-opacity hover:opacity-85">Solicitar cotización</a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div>
          <Eyebrow>UGC estratégico · Belleza, Bienestar & Lifestyle</Eyebrow>
          <h1 className="font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
            Contenido auténtico <em className="text-gold">que convierte.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Videos y fotos UGC para marcas que quieren conectar con su audiencia y vender más. Narrativa orgánica con ganchos psicológicos diseñados para TikTok Ads, Instagram Reels y e-commerce.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#portafolio" className="rounded-full bg-ink px-7 py-3.5 text-sm text-ink-foreground hover:opacity-85">Ver portafolio</a>
            <a href="#contacto" className="rounded-full border border-foreground/20 px-7 py-3.5 text-sm hover:bg-secondary">Cotizar proyecto</a>
          </div>
          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {[["4.2x", "ROAS promedio"], ["74%", "Retención 3s"], ["+45", "Marcas DTC"]].map(([v, l]) => (
              <div key={l}><dt className="font-serif text-3xl">{v}</dt><dd className="mt-1 text-xs text-muted-foreground">{l}</dd></div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto w-full max-w-xs">
          <Phone img={p1.url} eager>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 pt-20 text-ink-foreground">
              <p className="font-serif text-sm italic">“Probé 12 sérums antes de encontrar el que realmente repara mi barrera…”</p>
              <p className="mt-3 text-[11px] opacity-70">@valeriamontero.ugc · Paid Ad 4K</p>
            </div>
          </Phone>
          <div className="absolute -left-16 top-16 hidden rounded-xl border border-border bg-card p-4 shadow-lg sm:block">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Hook 3 segundos</p>
            <p className="font-serif text-2xl">74.8%</p>
          </div>
          <div className="absolute -right-12 bottom-24 hidden rounded-xl border border-border bg-card p-4 shadow-lg sm:block">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Meta Ads CTR</p>
            <p className="font-serif text-2xl text-gold">+312%</p>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="border-y border-border bg-secondary/50 py-10">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">Marcas y agencias que confían en este contenido</p>
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-x-14 gap-y-4 px-6 font-serif text-xl text-muted-foreground">
          {["Aura Botanicals", "Kinetic Labs", "Vela Home", "Solaris Roast", "Nova Skin MX"].map((b) => <span key={b}>{b}</span>)}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portafolio" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><Eyebrow>Portafolio curado</Eyebrow><h2 className="max-w-xl font-serif text-4xl md:text-5xl">Piezas diseñadas para detener el scroll.</h2></div>
          <div className="flex flex-wrap gap-2">
            {["Todos", "Belleza", "Tecnología", "Gastronomía"].map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${filter === f ? "border-ink bg-ink text-ink-foreground" : "border-border hover:bg-secondary"}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((w) => (
            <article key={w.title}>
              <div className="mx-auto max-w-[300px]"><Phone img={w.img} /></div>
              <div className="mx-auto mt-6 max-w-[300px]">
                <p className="text-xs uppercase tracking-widest text-gold">{w.niche} · {w.format}</p>
                <h3 className="mt-2 font-serif text-2xl">{w.title}</h3>
                <p className="mt-2 text-sm italic text-muted-foreground">{w.hook}</p>
                <div className="mt-4 flex gap-2">{w.stats.map((s) => <span key={s} className="rounded-full bg-secondary px-3 py-1 text-xs">{s}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="servicios" className="scroll-mt-20 bg-ink py-24 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Soluciones para marcas</Eyebrow>
          <h2 className="max-w-2xl font-serif text-4xl md:text-5xl">Entregables pensados para cada etapa del embudo.</h2>
          <div className="mt-16 grid gap-px overflow-hidden rounded-lg bg-ink-foreground/10 md:grid-cols-2 lg:grid-cols-3">
            {services.map(([t, d, tag], i) => (
              <div key={t} className="bg-ink p-8 transition-colors hover:bg-ink-foreground/5">
                <span className="font-serif text-sm text-gold">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-70">{d}</p>
                <p className="mt-6 text-xs uppercase tracking-widest text-gold">{tag}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="resultados" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <Eyebrow>Métricas verificadas</Eyebrow>
        <h2 className="max-w-2xl font-serif text-4xl md:text-5xl">Creatividad guiada por retorno de inversión.</h2>
        <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {metrics.map(([v, l, s]) => (
            <div key={l} className="rounded-lg border border-border bg-card p-6">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{l}</p>
              <p className="mt-3 font-serif text-5xl">{v}</p>
              <p className="mt-2 text-xs text-gold">{s}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {cases.map((c) => (
            <article key={c.title} className="rounded-lg border border-border bg-card p-8">
              <p className="text-xs uppercase tracking-widest text-gold">Caso de éxito · {c.tag}</p>
              <h3 className="mt-4 font-serif text-2xl leading-snug">{c.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
              <div className="mt-8 grid grid-cols-3 border-t border-border pt-6">
                {c.kpis.map(([v, l]) => <div key={l}><p className="font-serif text-3xl">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-secondary/60 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <figure>
            <img src={portrait.url} alt="Retrato editorial de Valeria Montero" loading="lazy" width={1152} height={1440} className="aspect-[4/5] w-full rounded-lg object-cover" />
            <figcaption className="mt-4 text-sm text-muted-foreground"><span className="font-serif text-lg text-foreground">Valeria Montero</span> · Estratega creativa & creadora UGC · CDMX / Remoto</figcaption>
          </figure>
          <div>
            <Eyebrow>Sobre mí</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl">Contenido que se siente <em className="text-gold">real</em>, diseñado con mentalidad de negocio.</h2>
            <p className="mt-8 leading-relaxed text-muted-foreground">Durante 4 años he ayudado a marcas DTC, startups y agencias de crecimiento a transformar productos complejos en historias cotidianas que generan confianza genuina.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">A diferencia de un influencer tradicional, mi enfoque no depende de seguidores: cada toma, luz y palabra del guion está pensada para funcionar en tus canales y escalar tus campañas.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[["Calidad 4K 60fps", "iPhone 16 Pro Max + luz natural/estudio"], ["Audio cristalino", "DJI Mic 2 de doble canal"], ["Entrega ágil", "3 a 5 días hábiles"]].map(([t, d]) => (
                <div key={t} className="border-l-2 border-gold pl-4"><p className="font-medium">{t}</p><p className="mt-1 text-xs text-muted-foreground">{d}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="proceso" className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24">
        <Eyebrow>Flujo de trabajo</Eyebrow>
        <h2 className="max-w-2xl font-serif text-4xl md:text-5xl">De tu brief al anuncio ganador en 5 pasos.</h2>
        <ol className="mt-14 grid gap-8 md:grid-cols-5">
          {steps.map(([t, d], i) => (
            <li key={t} className="border-t border-foreground/20 pt-6">
              <span className="font-serif text-4xl text-gold">0{i + 1}</span>
              <h3 className="mt-4 font-medium">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Pricing */}
      <section id="tarifas" className="scroll-mt-20 bg-secondary/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Inversión transparente</Eyebrow>
          <h2 className="font-serif text-4xl md:text-5xl">Paquetes flexibles para testear y escalar.</h2>
          <p className="mt-4 text-sm text-muted-foreground">Incluye uso orgánico + Paid Ads (30 días).</p>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={`relative flex flex-col rounded-lg p-8 ${p.featured ? "bg-ink text-ink-foreground shadow-2xl lg:-translate-y-4" : "border border-border bg-card"}`}>
                {p.featured && <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-[10px] uppercase tracking-widest text-accent-foreground">Más elegido</span>}
                <p className="text-xs uppercase tracking-widest text-gold">{p.tier}</p>
                <h3 className="mt-3 font-serif text-2xl">{p.name}</h3>
                <p className="mt-6"><span className="font-serif text-5xl">{p.price}</span> <span className="text-sm opacity-60">{p.unit}</span></p>
                <p className="mt-4 text-sm opacity-70">{p.desc}</p>
                <ul className="mt-8 flex-1 space-y-3 text-sm">{p.items.map((it) => <li key={it} className="flex gap-3"><span className="text-gold">✓</span>{it}</li>)}</ul>
                <a href="#contacto" onClick={() => setForm((f) => ({ ...f, plan: p.name }))} className={`mt-10 rounded-full py-3 text-center text-sm ${p.featured ? "bg-gold text-accent-foreground" : "bg-ink text-ink-foreground"} hover:opacity-85`}>{p.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>Testimonios</Eyebrow>
        <h2 className="font-serif text-4xl md:text-5xl">Lo que dicen los equipos de marketing.</h2>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map(([q, n, r]) => (
            <blockquote key={n} className="border-t border-foreground/20 pt-6">
              <p className="text-gold">★★★★★</p>
              <p className="mt-4 font-serif text-lg italic leading-relaxed">“{q}”</p>
              <footer className="mt-6 text-sm"><p className="font-medium">{n}</p><p className="text-muted-foreground">{r}</p></footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="scroll-mt-20 bg-ink py-24 text-ink-foreground">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">
          <div>
            <Eyebrow>Hablemos de tu campaña</Eyebrow>
            <h2 className="font-serif text-4xl md:text-5xl">Hagamos que tu marca sea <em className="text-gold">imposible de ignorar.</em></h2>
            <p className="mt-6 opacity-70">Respondo todas las propuestas comerciales en menos de 24 horas hábiles.</p>
            <div className="mt-10 space-y-4 text-sm">
              <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="block hover:text-gold">WhatsApp · +52 55 0000 0000</a>
              <a href={`mailto:${EMAIL}`} className="block hover:text-gold">Correo · {EMAIL}</a>
            </div>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); if (valid) window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank"); }} className="space-y-4 rounded-lg bg-ink-foreground/5 p-8">
            <h3 className="font-serif text-2xl">Solicitar cotización</h3>
            {([["name", "Tu nombre *", "text"], ["brand", "Marca o agencia *", "text"], ["email", "Correo corporativo *", "email"]] as const).map(([k, l, t]) => (
              <label key={k} className="block text-xs uppercase tracking-widest opacity-70">{l}
                <input required type={t} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="mt-2 w-full rounded-md border border-ink-foreground/20 bg-transparent px-4 py-3 text-sm normal-case tracking-normal outline-hidden focus:border-gold" />
              </label>
            ))}
            <label className="block text-xs uppercase tracking-widest opacity-70">Paquete de interés
              <select value={form.plan} onChange={(e) => setForm({ ...form, plan: e.target.value })} className="mt-2 w-full rounded-md border border-ink-foreground/20 bg-ink px-4 py-3 text-sm normal-case tracking-normal">
                {[...plans.map((p) => p.name), "Proyecto a la medida"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="block text-xs uppercase tracking-widest opacity-70">Objetivo o detalles
              <textarea rows={3} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className="mt-2 w-full rounded-md border border-ink-foreground/20 bg-transparent px-4 py-3 text-sm normal-case tracking-normal outline-hidden focus:border-gold" />
            </label>
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="submit" className="rounded-full bg-gold px-6 py-3 text-sm text-accent-foreground hover:opacity-85">Enviar por WhatsApp</button>
              <a href={`mailto:${EMAIL}?subject=${encodeURIComponent("Cotización UGC — " + form.brand)}&body=${encodeURIComponent(msg)}`} className="rounded-full border border-ink-foreground/30 px-6 py-3 text-sm hover:bg-ink-foreground/10">Enviar por correo</a>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-border py-10 text-center text-sm text-muted-foreground">
        <p><span className="font-serif text-foreground">Valeria Montero</span> · UGC & Performance Studio · © 2026</p>
      </footer>
    </div>
  );
}
