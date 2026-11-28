import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "N.O.V.A — Neural Orchestration and Virtual Assistant",
    template: "%s | N.O.V.A",
  },
  description: siteConfig.description,
  keywords: [
    "N.O.V.A",
    "Neural Orchestration and Virtual Assistant",
    "AI desktop assistant",
    "Windows AI assistant",
    "local AI",
    "Ollama",
    "Qwen3.5",
    "Qwen3-VL",
    "faster-whisper",
    "Piper TTS",
    "desktop perception",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: "N.O.V.A",
    title: "N.O.V.A — Your Desktop. Your AI. Your Control.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "N.O.V.A — Local-First AI Desktop Assistant for Windows",
    description: siteConfig.description,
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
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark`}>
      <body className="flex min-h-screen flex-col bg-[#07090f] text-slate-200 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-sky-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
