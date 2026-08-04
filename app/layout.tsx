import type { Metadata } from "next";
import "./globals.css";
import { siteContent } from "../src/data/site-content";

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  keywords: [
    "veterinaria",
    "animales exóticos",
    "cirugía veterinaria",
    "rayos X veterinarios",
    "ultrasonido veterinario",
    "estética canina y felina",
  ],
  openGraph: {
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: siteContent.seo.siteUrl,
    type: "website",
    locale: "es_MX",
    siteName: siteContent.name,
    images: [
      {
        url: siteContent.assets.hero,
        width: 960,
        height: 1280,
        alt: "Médico veterinario de Animal House con iguanas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    images: [siteContent.assets.hero],
  },
  alternates: {
    canonical: siteContent.seo.siteUrl,
  },
  other: {
    "codex-preview": "development",
  },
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
