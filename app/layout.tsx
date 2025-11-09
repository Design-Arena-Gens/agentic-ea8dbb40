import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { LanguageProvider } from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dwarka Electrical & Appliance Service | 4.8?",
  description:
    "Trusted electrical wiring, appliance repair, and installations in Dwarka Sector 05, Delhi. Call +91 98765 43210. Open Mon-Sat 10AM-8PM.",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Dwarka Electrical & Appliance Service | 4.8?",
    description:
      "Trusted electrical wiring, appliance repair, and installations in Dwarka Sector 05, Delhi.",
    url: "https://agentic-ea8dbb40.vercel.app",
    siteName: "Dwarka Electrical & Appliance Service",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <Header />
          {children}
          <FloatingWhatsApp />
          {/* LocalBusiness schema */}
          <script
            type="application/ld+json"
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: "Dwarka Electrical & Appliance Service",
                image: "https://agentic-ea8dbb40.vercel.app/favicon.ico",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Pocket 1, DDA SFA Flat, Dwarka Sector 05",
                  addressLocality: "Delhi",
                  postalCode: "110075",
                  addressCountry: "IN",
                },
                telephone: "+91 98765 43210",
                openingHours: [
                  "Mo-Sa 10:00-20:00",
                ],
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: "4.8",
                  reviewCount: 53,
                },
                url: "https://agentic-ea8dbb40.vercel.app",
                sameAs: [
                  "https://wa.me/919876543210",
                ],
              }),
            }}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
