# Changelog

## Sin publicar

- Contacto: enlace para descargar el CV en Word, junto al PDF.
- Contenido: secciones de inteligencia artificial (Codex y Claude) y proyectos personales; experiencia en Evertec complementada.
- Modalidad: remoto, con opción de un día a la semana en oficina, en el sitio y en el CV descargable (PDF y DOCX).
- Seguridad: Next.js 16.3.2 → 16.5.1 (corrige CVE críticas) y `npm audit fix` de dependencias transitivas; `npm audit --omit=dev` queda en 0.
- Dependabot semanal (npm) y mensual (Docker, Actions).
- La home pasa de dinámica a estática: se elimina `headers()` y la URL base sale de la variable obligatoria `SITE_URL`.
- SEO: canonical, `og:image` (1200×630, 75 KB), `twitter:card` large, `sitemap.xml`, `robots.txt` y JSON-LD `Person`.
- Accesibilidad: `h1` con espacio entre nombre y apellido; `header` y `footer` fuera de `<main>`; skip-link apunta a `#contenido`.

## 1.1.0 · 2026-07-16

- Pipeline Jenkins para compilación, empaquetado y despliegue.
- Artefacto standalone de Next.js en formato ZIP.
- Script de despliegue atómico por releases en Linux.
- Servicio `systemd` y configuración operativa documentada.

## 1.0.0 · 2026-07-16

- Primera versión del portafolio profesional.
- Perfil, experiencia, competencias, stack, formación y contacto.
- CV oficial 2026 descargable.
- Diseño responsive y metadatos para compartir en redes.
- Ejecución productiva en Linux mediante Docker Compose.
