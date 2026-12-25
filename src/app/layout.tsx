import type { Metadata } from "next";
import { Archivo, Geist_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subhasish Padhi — AI Engineer",
  description:
    "AI Engineer building production RAG platforms, governed multi-agent systems (LangGraph, IBM CUGA), and real-time Voice AI.",
  openGraph: {
    title: "Subhasish Padhi — AI Engineer",
    description:
      "Production RAG, governed multi-agent orchestration, and real-time multilingual Voice AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0f1012] text-[#e8eaed]">
        {children}
      </body>
    </html>
  );
}
