import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Anderson Marcolino — Engenharia, Dados, Gestão e Educação",
  description:
    "Portfólio editorial de Anderson Marcolino: Engenheiro Eletricista (CREA-PE 1817074296), Administrador, Mestre, Doutorando em Engenharia de Sistemas e Professor Universitário. Conexão entre Engenharia & Confiabilidade, Gestão & Dados e Educação & Comunidades.",
  keywords: [
    "Anderson Marcolino",
    "Engenharia Elétrica",
    "Business Intelligence",
    "Ciência de Dados",
    "Gestão de Operações",
    "Confiabilidade Elétrica",
    "NR-10",
    "GDG Recife",
    "Recife",
    "CREA-PE 1817074296",
  ],
  authors: [{ name: "Anderson Marcolino" }],
  openGraph: {
    title: "Anderson Marcolino — Engenharia, Dados, Gestão e Educação",
    description:
      "Portfólio pessoal e editorial conectando Engenharia & Confiabilidade, Gestão & Dados e Educação & Comunidades.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-paper text-ink font-sans flex flex-col">
        <a href="#conteudo-principal" className="skip-link">
          Ir para o conteúdo principal
        </a>
        {children}
      </body>
    </html>
  );
}
