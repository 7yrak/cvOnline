import type { Metadata, Viewport } from "next";
import { SITE_URL } from "../lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f6f2",
  colorScheme: "light",
};

const title = "Sergio Fica | Líder Técnico · Tech Lead";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description:
    "Líder Técnico con más de 13 años en desarrollo de software, arquitectura, integraciones, delivery y producción para banca, medios de pago y servicios críticos.",
  keywords: [
    "Sergio Fica",
    "Líder Técnico",
    "Tech Lead",
    "Java",
    "Spring Boot",
    "Arquitectura de software",
    "Integraciones",
    "Medios de pago",
    "Desarrollo asistido por IA",
    "Codex",
    "Claude",
    "Chile",
  ],
  authors: [{ name: "Sergio Fica" }],
  creator: "Sergio Fica",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    siteName: "Sergio Fica · Líder Técnico",
    title,
    description: "Conecto arquitectura, equipos y producción para convertir complejidad técnica en entregas confiables.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Sergio Fica · Líder Técnico · Tech Lead" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Arquitectura · Equipos · Integraciones · Producción",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
