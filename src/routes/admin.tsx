import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ImagePlus,
  LogOut,
  Save,
  ShieldCheck,
  Trash2,
  UploadCloud,
  Video,
} from "lucide-react";
import {
  cms,
  cmsConfigured,
  CMS_CONFIGURATION_MESSAGE,
  DEFAULT_SETTINGS,
  OWNER_EMAIL,
  SUPABASE_URL,
  type PortfolioMedia,
  type SiteSettings,
} from "@/lib/cms-client";

function getPublicStorageObjectKey(mediaUrl: string, bucket: string): string | null {
  try {
    const media = new URL(mediaUrl);
    if (!SUPABASE_URL || media.origin !== new URL(SUPABASE_URL).origin) return null;
    const marker = "/storage/v1/object/public/" + bucket + "/";
    const markerIndex = media.pathname.indexOf(marker);
    if (markerIndex < 0) return null;
    const encodedKey = media.pathname.slice(markerIndex + marker.length);
    if (!encodedKey) return null;
    return encodedKey
      .split("/")
      .map((segment) => {
        try {
          return decodeURIComponent(segment);
        } catch {
          return segment;
        }
      })
      .join("/");
  } catch {
    return null;
  }
}

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Ajustes privados | Valeria Bautista" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [booting, setBooting] = useState(true);
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState("");
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [items, setItems] = useState<PortfolioMedia[]>([]);
  const [feedback, setFeedback] = useState<
    Array<{
      id: string;
      client_name: string;
      brand_name: string | null;
      role: string | null;
      comment: string;
      rating: number;
      approved: boolean;
      published: boolean;
      created_at: string;
    }>
  >([]);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Lifestyle");
  const [kind, setKind] = useState<"image" | "video" | "audio">("image");
  const [url, setUrl] = useState("");
  const [poster, setPoster] = useState("");
  const [description, setDescription] = useState("");
  const [published, setPublished] = useState(true);
  const [file, setFile] = useState<File | null>(null);

  async function loadContent() {
    if (!cms) return;
    try {
      const [settingResult, mediaResult, feedbackResult] = await Promise.all([
        cms.from("site_settings").select("value").eq("id", "main").maybeSingle(),
        cms
          .from("site_media")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
        cms.from("client_feedback").select("*").order("created_at", { ascending: false }),
      ]);
      if (settingResult.data?.value)
        setSettings({ ...DEFAULT_SETTINGS, ...settingResult.data.value });
      if (mediaResult.data) setItems(mediaResult.data as PortfolioMedia[]);
      if (feedbackResult.data) setFeedback(feedbackResult.data as typeof feedback);
      if (settingResult.error || mediaResult.error || feedbackResult.error) {
        setNotice(
          "No se pudo cargar el contenido. Comprueba las tablas y políticas RLS indicadas en docs/OWNER-CMS-SETUP.md.",
        );
      }
    } catch {
      setNotice(
        "No se pudo conectar con el CMS. Comprueba la conexión, las credenciales y el estado de Supabase.",
      );
    }
  }

  useEffect(() => {
    if (!cms) {
      setBooting(false);
      return;
    }
    let active = true;
    const { data: listener } = cms.auth.onAuthStateChange((_event, session) => {
      const userEmail = session?.user?.email?.toLowerCase() ?? null;
      setSessionEmail(userEmail === OWNER_EMAIL ? userEmail : null);
    });
    void cms.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return;
        const user = data.session?.user;
        if (user?.email?.toLowerCase() === OWNER_EMAIL) setSessionEmail(user.email || null);
      })
      .catch(() => {
        if (active)
          setNotice(
            "No se pudo verificar la sesión. Comprueba la conectividad con Supabase e inténtalo de nuevo.",
          );
      })
      .finally(() => {
        if (active) setBooting(false);
      });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (sessionEmail) void loadContent();
  }, [sessionEmail]);

  async function signIn(event: FormEvent) {
    event.preventDefault();
    if (!cms) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await cms.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });
      if (result.error) {
        setNotice(
          "No se pudo iniciar sesión. Comprueba las credenciales de la cuenta propietaria.",
        );
      } else if (result.data.user?.email?.toLowerCase() !== OWNER_EMAIL) {
        await cms.auth.signOut();
        setNotice("Acceso denegado: esta cuenta no está autorizada como propietaria del sitio.");
      } else {
        setPassword("");
      }
    } catch {
      setNotice("No se pudo completar el inicio de sesión. Verifica la conexión con Supabase.");
    } finally {
      setBusy(false);
    }
  }

  async function saveSettings(event: FormEvent) {
    event.preventDefault();
    if (!cms) return;
    setBusy(true);
    setNotice("");
    const { error } = await cms
      .from("site_settings")
      .upsert({ id: "main", value: settings, updated_at: new Date().toISOString() });
    setBusy(false);
    setNotice(
      error
        ? "No se guardó. Revisa la configuración de la base de datos."
        : "Ajustes guardados. La página pública los mostrará al estar conectada al CMS.",
    );
  }

  async function addMedia(event: FormEvent) {
    event.preventDefault();
    if (!cms) return;
    setBusy(true);
    setNotice("");
    let mediaUrl = url.trim();
    const posterUrl = poster.trim() || null;
    let uploadedKey: string | null = null;
    if (file) {
      const allowedTypes: Record<typeof kind, string[]> = {
        image: ["image/jpeg", "image/png", "image/webp"],
        video: ["video/mp4", "video/webm", "video/quicktime"],
        audio: ["audio/mpeg", "audio/mp4", "audio/aac", "audio/wav", "audio/ogg", "audio/webm"],
      };
      const maxBytes = kind === "image" ? 12 * 1024 * 1024 : 50 * 1024 * 1024;
      if (!allowedTypes[kind].includes(file.type) || file.size > maxBytes) {
        setBusy(false);
        setNotice(
          `Archivo no válido. Formatos admitidos: ${allowedTypes[kind].join(", ")}. Tamaño máximo: ${kind === "image" ? "12 MB" : "50 MB"}.`,
        );
        return;
      }
      const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
      const key = `${Date.now()}-${safeName}`;
      uploadedKey = key;
      const { error: uploadError } = await cms.storage
        .from("valeria-media")
        .upload(key, file, { upsert: false, contentType: file.type });
      if (uploadError) {
        setBusy(false);
        setNotice(
          "No se pudo subir el archivo. Comprueba el bucket y su política de almacenamiento.",
        );
        return;
      }
      const { data } = cms.storage.from("valeria-media").getPublicUrl(key);
      mediaUrl = data.publicUrl;
    }
    if (
      !mediaUrl ||
      !/^https:\/\//i.test(mediaUrl) ||
      (posterUrl && !/^https:\/\//i.test(posterUrl))
    ) {
      if (uploadedKey) await cms.storage.from("valeria-media").remove([uploadedKey]);
      setBusy(false);
      setNotice("Añade una URL HTTPS válida para el contenido y la portada.");
      return;
    }
    const { error } = await cms.from("site_media").insert({
      title: title.trim(),
      category,
      media_type: kind,
      media_url: mediaUrl,
      poster_url: posterUrl,
      description: description.trim(),
      published,
      sort_order: items.length,
    });
    setBusy(false);
    if (error) {
      if (uploadedKey) await cms.storage.from("valeria-media").remove([uploadedKey]);
      setNotice(
        "No se pudo registrar el contenido. Revisa las políticas RLS y el almacenamiento; si falló el registro, verifica el bucket por si quedó un archivo huérfano.",
      );
      return;
    }
    setTitle("");
    setUrl("");
    setPoster("");
    setDescription("");
    setFile(null);
    setNotice("Contenido registrado correctamente.");
    await loadContent();
  }

  async function toggleFeedback(item: (typeof feedback)[number]) {
    if (!cms) return;
    const nextApproved = !(item.approved && item.published);
    const { error } = await cms
      .from("client_feedback")
      .update({ approved: nextApproved, published: nextApproved })
      .eq("id", item.id);
    setNotice(
      error
        ? "No se pudo actualizar la opinión."
        : nextApproved
          ? "Opinión aprobada y publicada."
          : "Opinión retirada de la página pública.",
    );
    if (!error) await loadContent();
  }

  async function removeFeedback(item: (typeof feedback)[number]) {
    if (
      !cms ||
      !window.confirm(
        `¿Eliminar la opinión de ${item.client_name}? Esta acción no se puede deshacer.`,
      )
    )
      return;
    const { error } = await cms.from("client_feedback").delete().eq("id", item.id);
    setNotice(error ? "No se pudo eliminar la opinión." : "Opinión eliminada.");
    if (!error) await loadContent();
  }

  async function togglePublish(item: PortfolioMedia) {
    if (!cms) return;
    const { error } = await cms
      .from("site_media")
      .update({ published: !item.published })
      .eq("id", item.id);
    setNotice(
      error
        ? "No se pudo actualizar la publicación."
        : !item.published
          ? "Contenido publicado."
          : "Contenido ocultado.",
    );
    if (!error) await loadContent();
  }

  async function removeItem(item: PortfolioMedia) {
    if (!cms || !window.confirm(`¿Eliminar “${item.title}”? Esta acción no se puede deshacer.`))
      return;
    setBusy(true);
    const { error } = await cms.from("site_media").delete().eq("id", item.id);
    if (error) {
      setBusy(false);
      setNotice("No se pudo eliminar el registro multimedia.");
      return;
    }
    const objectKey = getPublicStorageObjectKey(item.media_url, "valeria-media");
    const looksLikeOwnedStoragePath = item.media_url.includes(
      "/storage/v1/object/public/valeria-media/",
    );
    let storageWarning = looksLikeOwnedStoragePath && !objectKey;
    if (objectKey) {
      try {
        const { error: storageError } = await cms.storage.from("valeria-media").remove([objectKey]);
        storageWarning = Boolean(storageError);
      } catch {
        storageWarning = true;
      }
    }
    setBusy(false);
    setNotice(
      storageWarning
        ? "Registro eliminado. No se pudo borrar el archivo de Storage; revisa el bucket para evitar un archivo huérfano."
        : "Contenido eliminado.",
    );
    await loadContent();
  }

  if (!cmsConfigured)
    return (
      <main className="admin-page-shell min-h-screen px-5 py-12">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#ded4cd] bg-white p-8">
          <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm">
            <ArrowLeft size={16} /> Volver al sitio
          </a>
          <ShieldCheck className="mb-4" size={32} />
          <h1 className="font-serif text-4xl">Centro privado de Valeria</h1>
          <p className="mt-4 leading-7 text-stone-600">
            {CMS_CONFIGURATION_MESSAGE} Para proteger la cuenta y conservar los cambios entre
            dispositivos, configura las variables y políticas indicadas en la guía de instalación.
            No se usa una contraseña simulada ni almacenamiento local inseguro.
          </p>
          <p className="mt-4 text-sm">
            Cuenta propietaria prevista: <strong>{OWNER_EMAIL}</strong>
          </p>
          <a className="mt-6 inline-block underline" href="https://supabase.com/dashboard">
            Abrir Supabase
          </a>
        </div>
      </main>
    );

  if (booting)
    return (
      <main className="admin-page-shell min-h-screen grid place-items-center">
        Comprobando sesión segura…
      </main>
    );

  if (!sessionEmail)
    return (
      <main className="admin-page-shell min-h-screen px-5 py-12">
        <form
          onSubmit={signIn}
          className="mx-auto max-w-md rounded-2xl border border-[#ded4cd] bg-white p-8 shadow-sm"
        >
          <a href="/" className="mb-8 inline-flex items-center gap-2 text-sm">
            <ArrowLeft size={16} /> Volver al sitio
          </a>
          <ShieldCheck size={32} className="mb-4 text-[#9e566d]" />
          <p className="text-xs uppercase tracking-[.2em] text-[#9e566d]">Acceso restringido</p>
          <h1 className="mt-2 font-serif text-4xl">Ajustes del sitio</h1>
          <p className="my-5 text-sm leading-6 text-stone-600">
            Solo la cuenta propietaria puede administrar contenido, medios y datos públicos.
          </p>
          <label className="mb-2 block text-sm">Correo de la cuenta propietaria</label>
          <input
            className="mb-4 w-full rounded-lg border p-3"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="mb-2 block text-sm">Contraseña</label>
          <input
            className="mb-5 w-full rounded-lg border p-3"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            disabled={busy}
            className="w-full rounded-lg bg-[#282421] p-3 text-white disabled:opacity-50"
          >
            {busy ? "Validando…" : "Entrar al panel"}
          </button>
          {notice && (
            <p role="status" className="mt-4 text-sm text-[#9e566d]">
              {notice}
            </p>
          )}
          <p className="mt-5 text-xs leading-5 text-stone-500">
            La cuenta debe existir en Supabase Auth y usar exactamente el correo autorizado. El
            control real de permisos se aplica también en la base de datos.
          </p>
        </form>
      </main>
    );

  return (
    <main className="admin-page-shell min-h-screen px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[.2em] text-[#9e566d]">
              Valeria Bautista · CMS privado
            </p>
            <h1 className="mt-2 font-serif text-4xl md:text-5xl">Tu sitio, tus historias.</h1>
            <p className="mt-2 text-sm text-stone-600">Sesión: {sessionEmail}</p>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm"
            >
              <ArrowLeft size={16} /> Ver sitio
            </a>
            <button
              onClick={() => void cms?.auth.signOut()}
              className="inline-flex items-center gap-2 rounded-lg border px-4 py-3 text-sm"
            >
              <LogOut size={16} /> Salir
            </button>
          </div>
        </header>
        {notice && (
          <p role="status" className="mb-5 rounded-lg border border-[#dfc3cb] bg-white p-4 text-sm">
            {notice}
          </p>
        )}
        <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
          <section className="rounded-2xl border border-[#ded4cd] bg-white p-6">
            <h2 className="mb-5 font-serif text-3xl">Ajustes generales</h2>
            <form onSubmit={saveSettings} className="space-y-4">
              {(
                [
                  ["hero_title", "Titular principal"],
                  ["hero_description", "Descripción principal"],
                  ["announcement", "Franja superior"],
                  ["contact_email", "Correo público"],
                  ["contact_whatsapp", "WhatsApp (código país, solo números)"],
                  ["instagram_url", "Enlace de Instagram"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="block text-sm">
                  {label}
                  {key === "hero_description" || key === "hero_title" || key === "announcement" ? (
                    <textarea
                      className="mt-2 w-full rounded-lg border p-3"
                      rows={key === "hero_description" ? 4 : 2}
                      value={settings[key]}
                      onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                    />
                  ) : (
                    <input
                      className="mt-2 w-full rounded-lg border p-3"
                      value={settings[key]}
                      onChange={(e) => setSettings((s) => ({ ...s, [key]: e.target.value }))}
                    />
                  )}
                </label>
              ))}
              <button
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-lg bg-[#282421] px-5 py-3 text-sm text-white"
              >
                <Save size={16} /> Guardar ajustes
              </button>
            </form>
          </section>
          <section className="rounded-2xl border border-[#ded4cd] bg-white p-6">
            <h2 className="mb-5 font-serif text-3xl">Publicar contenido</h2>
            <form onSubmit={addMedia} className="space-y-4">
              <label className="block text-sm">
                Título
                <input
                  required
                  maxLength={100}
                  className="mt-2 w-full rounded-lg border p-3"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm">
                  Categoría
                  <select
                    className="mt-2 w-full rounded-lg border p-3"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {[
                      "Belleza",
                      "Lifestyle",
                      "Restaurantes",
                      "Eventos",
                      "Travel",
                      "Bienestar",
                      "Retail",
                      "Otros",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  Formato
                  <select
                    className="mt-2 w-full rounded-lg border p-3"
                    value={kind}
                    onChange={(e) => setKind(e.target.value as "image" | "video" | "audio")}
                  >
                    <option value="image">Fotografía</option>
                    <option value="video">Video / Reel</option>
                    <option value="audio">Audio / Voiceover</option>
                  </select>
                </label>
              </div>
              <label className="block text-sm">
                Archivo de foto, video o audio (opcional)
                <span className="mt-2 flex items-center gap-2 rounded-lg border border-dashed p-4">
                  <UploadCloud size={18} />
                  <input
                    type="file"
                    accept={
                      kind === "image"
                        ? "image/jpeg,image/png,image/webp"
                        : kind === "video"
                          ? "video/mp4,video/webm,video/quicktime"
                          : "audio/mpeg,audio/mp4,audio/aac,audio/wav,audio/ogg,audio/webm"
                    }
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                  />
                </span>
                <span className="mt-1 block text-xs text-stone-500">
                  Límites: imágenes 12 MB; video/audio 50 MB. Las URL externas deben usar HTTPS y
                  contar con derechos de uso.
                </span>
              </label>
              <label className="block text-sm">
                O URL HTTPS del contenido
                <input
                  className="mt-2 w-full rounded-lg border p-3"
                  type="url"
                  placeholder="https://…"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </label>
              {kind === "video" && (
                <label className="block text-sm">
                  URL de portada (opcional)
                  <input
                    className="mt-2 w-full rounded-lg border p-3"
                    type="url"
                    placeholder="https://…"
                    value={poster}
                    onChange={(e) => setPoster(e.target.value)}
                  />
                </label>
              )}
              <label className="block text-sm">
                Descripción
                <textarea
                  maxLength={500}
                  rows={3}
                  className="mt-2 w-full rounded-lg border p-3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                />{" "}
                Publicar al guardar
              </label>
              <button
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-lg bg-[#282421] px-5 py-3 text-sm text-white"
              >
                <ImagePlus size={16} /> Guardar contenido
              </button>
            </form>
          </section>
        </div>
        <section className="mt-6 rounded-2xl border border-[#ded4cd] bg-white p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h2 className="font-serif text-3xl">Biblioteca multimedia</h2>
            <span className="text-sm text-stone-500">{items.length} elementos</span>
          </div>
          {items.length === 0 ? (
            <p className="text-sm text-stone-500">
              Todavía no hay contenido cargado desde el panel.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((item) => (
                <article key={item.id} className="overflow-hidden rounded-xl border">
                  <div className="aspect-[4/3] bg-stone-100">
                    {item.media_type === "video" ? (
                      <div className="grid h-full place-items-center">
                        <Video size={32} />
                        <a
                          className="underline"
                          href={item.media_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Abrir video
                        </a>
                      </div>
                    ) : item.media_type === "audio" ? (
                      <div className="grid h-full place-items-center gap-3 p-4">
                        <span className="text-xs tracking-widest">AUDIO / VOICEOVER</span>
                        <audio
                          src={item.media_url}
                          controls
                          preload="metadata"
                          className="max-w-full"
                        />
                      </div>
                    ) : (
                      <img
                        src={item.media_url}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-xs uppercase tracking-wider text-[#9e566d]">
                      {item.category} · {item.media_type}
                    </p>
                    <h3 className="mt-1 font-medium">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-sm text-stone-500">{item.description}</p>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => void togglePublish(item)}
                        className="rounded-md border px-3 py-2 text-xs"
                      >
                        {item.published ? "Ocultar" : "Publicar"}
                      </button>
                      <button
                        onClick={() => void removeItem(item)}
                        className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs text-red-700"
                      >
                        <Trash2 size={13} /> Eliminar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <section className="mt-6 rounded-2xl border border-[#ded4cd] bg-white p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-3xl">Opiniones de clientes y marcas</h2>
              <p className="mt-2 text-sm text-stone-500">
                Las opiniones nuevas quedan pendientes; solo se publican con aprobación explícita.
              </p>
            </div>
            <span className="text-sm text-stone-500">{feedback.length} opiniones</span>
          </div>
          {feedback.length === 0 ? (
            <p className="text-sm text-stone-500">Todavía no hay opiniones enviadas.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {feedback.map((item) => (
                <article key={item.id} className="rounded-xl border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <strong>{item.client_name}</strong>
                      <p className="text-sm text-stone-500">
                        {item.brand_name || "Sin marca"}
                        {item.role ? " · " + item.role : ""}
                      </p>
                    </div>
                    <span className="text-sm" aria-label={item.rating + " de 5 estrellas"}>
                      {"★".repeat(item.rating)}
                      {"☆".repeat(5 - item.rating)}
                    </span>
                  </div>
                  <p className="my-3 whitespace-pre-wrap text-sm leading-6">{item.comment}</p>
                  <p className="mb-3 text-xs text-stone-500">
                    Estado: {item.approved && item.published ? "Publicada" : "Pendiente / oculta"}
                  </p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => void toggleFeedback(item)}
                      className="rounded-md border px-3 py-2 text-xs"
                    >
                      {item.approved && item.published
                        ? "Retirar publicación"
                        : "Aprobar y publicar"}
                    </button>
                    <button
                      onClick={() => void removeFeedback(item)}
                      className="rounded-md border px-3 py-2 text-xs text-red-700"
                    >
                      Eliminar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
        <p className="mt-8 text-center text-xs tracking-wide text-stone-500">
          TECNOLOGÍA CREADA POR TAMV ONLINE NETWORK · ORGULLOSAMENTE REALMONTENSES
        </p>
      </div>
    </main>
  );
}
