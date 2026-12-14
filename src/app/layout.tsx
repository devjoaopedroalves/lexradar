import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LexRadar — Controladoria de Intimações DJEN e Prazos CPC/2015",
  description:
    "Varredura de madrugada no Diário de Justiça Eletrônico Nacional (CNJ). Resumos executivos de intimações com memória de cálculo em dias úteis (Arts. 219, 220 e 224 do CPC) no seu WhatsApp às 07:00.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Literata:ital,opsz,wght@0,7..72,500;0,7..72,600;0,7..72,700;1,7..72,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#F6F4EE] text-[#12151C]">{children}</body>
    </html>
  );
}
