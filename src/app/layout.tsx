import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"
import type React from "react"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "MiamiStylls | Micropigmentación y Estética Facial Premium",
  description: "Especialista en micropigmentación, diseño de cejas y estética facial en Maracaibo, Venezuela. Ana Rodriguez resalta tu belleza natural con técnicas de lujo.",
  keywords: [
    "micropigmentación maracaibo",
    "microblading venezuela",
    "ana rodriguez estética",
    "miamistylls",
    "cejas perfectas",
    "neutralización de labios",
    "pestañas maracaibo"
  ],
  metadataBase: new URL("https://miamistylls.com"),
  authors: [{ name: "Ana Rodriguez" }],
  creator: "MiamiStylls",
  publisher: "MiamiStylls",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_VE",
    url: "https://miamistylls.com",
    title: "MiamiStylls | Micropigmentación Premium",
    description: "Transforma tu mirada con Ana Rodriguez en Maracaibo.",
    siteName: "MiamiStylls",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MiamiStylls — Ana Rodriguez",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MiamiStylls | Estética Facial",
    description: "Micropigmentación de lujo en Maracaibo.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://miamistylls.com",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BeautySalon",
              "name": "MiamiStylls",
              "image": "https://miamistylls.com/ana.png",
              "@id": "https://miamistylls.com",
              "url": "https://miamistylls.com",
              "telephone": "+584141699512",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Maracaibo",
                "addressLocality": "Maracaibo",
                "addressRegion": "Zulia",
                "addressCountry": "VE"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 10.6427,
                "longitude": -71.6125
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "19:00"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-[#0a0a0a] text-white antialiased`}>
        {children}
      </body>
    </html>
  )
}
