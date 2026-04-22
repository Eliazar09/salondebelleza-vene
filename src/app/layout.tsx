import type { Metadata, Viewport } from "next"
import "./globals.css"
import { SmoothScroll } from "@/components/ui/smooth-scroll"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
}

export const metadata: Metadata = {
  metadataBase: new URL("https://klissiarayane.com.br"),
  title: {
    default: "Klissia Rayane | Beleza feminina em Manaus - AM",
    template: "%s | Klissia Rayane",
  },
  description:
    "Beleza & autoestima em cada detalhe. Alisamentos, extensão de cílios e design de sobrancelhas em Manaus - AM. Agende seu horário pelo WhatsApp.",
  keywords: [
    "salao de beleza manaus",
    "beleza feminina manaus",
    "alisamento capilar manaus",
    "extensao de cilios manaus",
    "design de sobrancelhas manaus",
    "estetica manaus am",
    "klissia rayane",
  ],
  authors: [{ name: "Klissia Rayane" }],
  creator: "Klissia Rayane",
  publisher: "Klissia Rayane",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://klissiarayane.com.br",
  },
  openGraph: {
    title: "Klissia Rayane | Beleza feminina em Manaus - AM",
    description: "Beleza & autoestima em cada detalhe. Alisamentos, cílios e sobrancelhas.",
    url: "https://klissiarayane.com.br",
    siteName: "Klissia Rayane",
    images: [
      {
        url: "/image.png",
        width: 1200,
        height: 630,
        alt: "Klissia Rayane - Beleza feminina em Manaus - AM",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Klissia Rayane | Beleza feminina em Manaus - AM",
    description: "Alisamentos, extensão de cílios e design de sobrancelhas.",
    images: ["/image.png"],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
  },
  category: "business",
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "name": "Klissia Rayane",
  "image": "https://klissiarayane.com.br/image.png",
  "@id": "https://klissiarayane.com.br",
  "url": "https://klissiarayane.com.br",
  "telephone": "+5595991267894",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Manaus",
    "addressRegion": "AM",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -3.119,
    "longitude": -60.0217
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "19:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "17:00"
    }
  ],
  "sameAs": [
    "https://www.instagram.com/",
    "https://www.facebook.com/"
  ],
}


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://videos.pexels.com" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap"
          rel="stylesheet"
        />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Klissia Rayane" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="antialiased bg-[#0a0a0a] text-[#fafafa] overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
