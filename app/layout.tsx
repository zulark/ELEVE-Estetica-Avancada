import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import { SiteHeader } from "./components/SiteHeader";
import { WhatsAppButton } from "./components/WhatsAppButton";
import { SiteFooter } from "./components/SiteFooter";
import { Concierge } from "./components/Concierge";
import { Intro } from "./components/Intro";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const introScript =
  "try{if(sessionStorage.getItem('eleve-intro')){document.documentElement.dataset.introSeen=''}else{sessionStorage.setItem('eleve-intro','1')}}catch(e){}";

const description =
  "Clínica de estética avançada no Batel, em Curitiba. Tratamentos faciais e corporais com avaliação individual e tempo para você. Projeto de portfólio com marca fictícia.";

export const metadata: Metadata = {
  metadataBase: new URL("https://zulark.github.io"),
  title: "ÉLEVÉ — Estética Avançada",
  description,
  openGraph: {
    title: "ÉLEVÉ — Estética Avançada",
    description,
    locale: "pt_BR",
    type: "website",
    siteName: "ÉLEVÉ",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Intro />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Concierge />
        <WhatsAppButton />
      </body>
    </html>
  );
}
