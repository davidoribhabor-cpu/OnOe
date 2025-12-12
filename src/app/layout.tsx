import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://onoelectric.com'),
  title: {
    default: 'OnO Electric - Solar Panel Installation & EV Charging in Calgary',
    template: '%s | OnO Electric Calgary'
  },
  description: 'Calgary\'s trusted solar panel installation experts. Certified Master Electricians offering solar energy systems, EV charging stations, and electrical services. Save with federal and provincial rebates.',
  keywords: ['solar panels Calgary', 'solar installation Calgary', 'EV charging Calgary', 'solar energy Alberta', 'OnO Electric', 'solar rebates Calgary', 'residential solar Calgary', 'commercial solar Calgary', 'electrician Calgary', 'renewable energy Calgary'],
  authors: [{ name: 'OnO Electric' }],
  creator: 'OnO Electric',
  publisher: 'OnO Electric',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_CA',
    url: 'https://onoelectric.com',
    siteName: 'OnO Electric',
    title: 'OnO Electric - Solar Panel Installation & EV Charging in Calgary',
    description: 'Calgary\'s trusted solar panel installation experts. Certified Master Electricians offering solar energy systems, EV charging stations, and electrical services.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'OnO Electric Solar Installation Calgary',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OnO Electric - Solar Panel Installation Calgary',
    description: 'Calgary\'s trusted solar experts. Certified Master Electricians for solar energy systems and EV charging.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://onoelectric.com',
  },
  verification: {
    google: 'your-google-site-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          id="orchids-browser-logs"
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts/orchids-browser-logs.js"
          strategy="afterInteractive"
          data-orchids-project-id="3c25c1b6-b8d9-4074-95c8-eaa409b2cd81"
        />
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
        <VisualEditsMessenger />
      </body>
    </html>
  );
}