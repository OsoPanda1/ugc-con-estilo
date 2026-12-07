type ValeriaBrandProps = { footer?: boolean; compact?: boolean; linked?: boolean };

export function ValeriaBrand({
  footer = false,
  compact = false,
  linked = true,
}: ValeriaBrandProps) {
  const content = (
    <>
      <img
        className="valeria-brand__symbol"
        src="/valeria-bautista-monogram.svg"
        alt=""
        aria-hidden="true"
      />
      <span className="valeria-brand__wording">
        <strong>
          VALERIA <span>BAUTISTA</span>
        </strong>
        {!compact && (
          <small>
            {footer ? "CREATIVIDAD · ESTRATEGIA · CONEXIÓN" : "UGC CREATOR & CONTENT STRATEGY"}
          </small>
        )}
      </span>
    </>
  );
  return linked ? (
    <a
      className={
        "valeria-brand" +
        (footer ? " valeria-brand--footer" : "") +
        (compact ? " valeria-brand--compact" : "")
      }
      href="#inicio"
      aria-label="Valeria Bautista, inicio"
    >
      {content}
    </a>
  ) : (
    <span
      className={
        "valeria-brand" +
        (footer ? " valeria-brand--footer" : "") +
        (compact ? " valeria-brand--compact" : "")
      }
    >
      {content}
    </span>
  );
}
