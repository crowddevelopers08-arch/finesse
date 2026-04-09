import type React from "react"
import type { Metadata } from "next"
import { Geist, Manrope } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Finesse Aesthetic",
  description:
    "At Finesse, we believe skincare should be science-backed, not guesswork. Our mission is to help you achieve radiant, healthy skin—without invasive procedures.",
generator: "Nextjs15",
  icons: {
    icon: [
      { url: "/preview.jpg", sizes: "16x16", type: "image/png" },
      { url: "/preview.jpg", sizes: "32x32", type: "image/png" },
      { url: "/preview.jpg", sizes: "48x48", type: "image/png" },
      { url: "/preview.jpg", sizes: "192x192", type: "image/png" },
      { url: "/preview.jpg", sizes: "512x512", type: "image/png" }, 
    ],
    apple: [
      { url: "/preview.jpg", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/preview.jpg",
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${manrope.variable} antialiased`}>
      <head>
        {/* Google Tag Manager Script */}
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-11191847199"
          strategy="afterInteractive"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-11191847199');
              
              gtag('config', 'AW-11191847199/maB9CJufjJkbEJ-S2Ngp', {
                'phone_conversion_number': '073050 78046'
              });
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}