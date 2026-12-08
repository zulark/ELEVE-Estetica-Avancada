
import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"]
})

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "ÉLEVÉ — Estética Avançada",
  description: "Sua melhor versão começa com autocuidado",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorantGaramond.variable} ${playfair.variable} min-h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F8F6F2] font-main text-[#34332E] selection:bg-[#D9CEBC] selection:text-[#34332E]">
        {children}
      </body>
    </html>
  );
}
