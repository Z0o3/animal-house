import type { Metadata } from "next";
import "./globals.css";
import { siteContent } from "../src/data/site-content";

const SEO_TITLE = "Veterinaria 24 horas en Apodaca, Nuevo León | Animal House";

const SEO_DESCRIPTION =
  "Veterinaria 24 horas en Apodaca, Nuevo León. Consulta, cirugías, rayos X, ultrasonido, laboratorio, estética y atención para perros, gatos y animales exóticos.";

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),

  /*
   * SEO PRINCIPAL
   *
   * La página principal busca posicionarse principalmente para:
   * - veterinaria en Apodaca
   * - veterinaria Apodaca
   *
   * Las páginas internas podrán usar el template automáticamente:
   * "Animales exóticos en Apodaca | Animal House"
   */
  title: {
    default: SEO_TITLE,
    template: "%s | Animal House",
  },

  description: SEO_DESCRIPTION,

  applicationName: "Veterinaria Animal House",

  category: "Veterinaria",

  creator: "Veterinaria Animal House",

  publisher: "Veterinaria Animal House",

  /*
   * URL CANÓNICA
   *
   * Le indicamos a Google que esta es la versión oficial
   * de la página principal.
   */
  alternates: {
    canonical: "/",
  },

  /*
   * GOOGLE Y OTROS BUSCADORES
   *
   * Permitimos indexación y seguimiento de enlaces.
   */
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,

      /*
       * Permite a Google utilizar previews amplios
       * en los resultados cuando corresponda.
       */
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  /*
   * OPEN GRAPH
   *
   * Controla cómo aparece Animal House al compartir
   * la página en WhatsApp, Facebook, Messenger, etc.
   */
  openGraph: {
    type: "website",

    locale: "es_MX",

    url: "/",

    siteName: "Veterinaria Animal House",

    title: SEO_TITLE,

    description: SEO_DESCRIPTION,

    images: [
      {
        url: siteContent.assets.hero,
        width: 960,
        height: 1280,
        alt: "Veterinaria Animal House en Apodaca, Nuevo León",
      },
    ],
  },

  /*
   * TWITTER / X
   */
  twitter: {
    card: "summary_large_image",

    title: SEO_TITLE,

    description: SEO_DESCRIPTION,

    images: [siteContent.assets.hero],
  },

  /*
   * FAVICON
   */
  icons: {
    icon: [
      {
        url: "/images/logo-animal-house.jpg",
        type: "image/jpeg",
      },
    ],

    shortcut: "/images/logo-animal-house.jpg",

    apple: "/images/logo-animal-house.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
