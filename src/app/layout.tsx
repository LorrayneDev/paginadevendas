import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Domine a Programação | Curso Completo com Projetos Práticos",
  description: "Transforme sua carreira com nosso curso completo de programação. Aprenda do básico ao avançado com 120+ horas, 50+ projetos práticos, mentorias e certificação.",
  keywords: ["curso programação", "aprender programação", "curso development", "React", "Next.js", "JavaScript", "curso web", "carreira tech"],
  authors: [{ name: "CodeMaster Academy" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Domine a Programação - 60% OFF",
    description: "Curso completo de programação com 120+ horas de conteúdo, 50+ projetos práticos e mentorias. Aproveite a oferta de lançamento!",
    url: "https://codemaster.com",
    siteName: "CodeMaster Academy",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Domine a Programação - 60% OFF",
    description: "Curso completo de programação com 120+ horas de conteúdo, 50+ projetos práticos e mentorias.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
