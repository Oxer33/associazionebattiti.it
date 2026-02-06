// =============================================================================
// ROOT LAYOUT - Associazione Battiti
// Layout principale con font, metadata globali, Navbar e Footer
// =============================================================================

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// --- FONT SETUP ---
// Inter per il body text - leggibile e moderno
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Plus Jakarta Sans per headings - display font elegante
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// --- METADATA SEO ---
export const metadata: Metadata = {
  title: {
    default: "Battiti | Associazione Cardiopatie Congenite | Ospedale Monaldi Napoli",
    template: "%s | Associazione Battiti",
  },
  description:
    "Associazione di supporto ai pazienti cardiopatici congeniti e alle famiglie. Ospedale Monaldi di Napoli. Cardiologia e cardiochirurgia pediatrica.",
  keywords: [
    "associazione battiti",
    "cardiopatie congenite",
    "ospedale monaldi",
    "cardiologia pediatrica",
    "cardiochirurgia pediatrica",
    "GUCH",
    "napoli",
    "donazioni",
    "volontariato",
  ],
  authors: [{ name: "Associazione Battiti" }],
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: "https://www.associazionebattiti.it",
    siteName: "Associazione Battiti",
    title: "Battiti | Vicini ai cuori che soffrono",
    description:
      "Supporto ai pazienti cardiopatici congeniti e alle loro famiglie, in collaborazione con l'Ospedale Monaldi di Napoli.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Associazione Battiti",
    description: "Vicini ai cuori che soffrono. Supporto alle cardiopatie congenite.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased">
        {/* Navbar sticky globale */}
        <Navbar />

        {/* Contenuto principale della pagina */}
        <main className="min-h-screen">{children}</main>

        {/* Footer globale */}
        <Footer />
      </body>
    </html>
  );
}
