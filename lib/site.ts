/**
 * URL pública del sitio. Se lee en build time (la página es estática).
 * En producción es obligatoria: no se asume ningún dominio por defecto.
 */
function resolveSiteUrl(): string {
  const raw = process.env.SITE_URL?.trim();

  if (!raw) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "SITE_URL es obligatoria para compilar en producción (ej. https://cv.midominio.cl). Ver README y .env.example.",
      );
    }
    return "http://localhost:3000";
  }

  const url = new URL(raw);
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error(`SITE_URL debe usar http o https: ${raw}`);
  }
  return url.origin;
}

export const SITE_URL = resolveSiteUrl();
