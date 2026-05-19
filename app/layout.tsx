import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#08090d",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "Ela Perdeu Interesse? | Dating AI para WhatsApp, Instagram e Tinder",
  description:
    "Cole uma conversa e descubra em segundos se ela perdeu o interesse, o nível de atração, seus erros e a melhor próxima mensagem.",
  keywords: [
    "dating AI",
    "relationship AI",
    "conversation analyzer",
    "tinder assistant",
    "whatsapp AI analysis",
    "analisador de conversa",
    "ela perdeu interesse",
  ],
  openGraph: {
    title: "Ela Perdeu Interesse?",
    description:
      "Análise emocional de conversas para saber se ainda existe atração e qual mensagem mandar agora.",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Ela Perdeu Interesse?",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ela Perdeu Interesse?",
    description: "Cole a conversa. Receba o diagnóstico. Mande a resposta certa.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} noise antialiased`}>
        {children}
      </body>
    </html>
  );
}
