import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  title: {
    default: "Monexo Sportwear | Move Easy. Look Sharp.",
    template: "%s | Monexo Sportwear"
  },
  description: siteConfig.description,
  keywords: [
    "Monexo",
    "baju olahraga",
    "sportwear lokal",
    "kaos running",
    "baju gym",
    "baju olahraga wanita",
    "baju olahraga pria",
    "website UMKM",
    "checkout WhatsApp"
  ],
  authors: [{ name: "Reylucha Biel" }],
  creator: "Reylucha Biel",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: "Monexo Sportwear",
    description: "Sportwear stylish, nyaman, dan ramah kantong untuk gerak harianmu.",
    images: [
      {
        url: "/images/logo.webp",
        width: 112,
        height: 72,
        alt: "Logo Monexo Sportwear"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Monexo Sportwear",
    description: "Website katalog UMKM sportwear dengan checkout WhatsApp.",
    images: ["/images/logo.webp"]
  },
  robots: {
    index: true,
    follow: true
  },
  manifest: "/site.webmanifest"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#c8102e",
  colorScheme: "light"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten utama
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
