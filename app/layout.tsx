import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-garamont",
  subsets: ["latin"],
}) 

export const metadata: Metadata = {
  title: "ÉLEVÉ - Estética Avançada",
  description: "Sua melhor versão começa com autocuidado",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-main">{children}</body>
    </html>
  );
}
