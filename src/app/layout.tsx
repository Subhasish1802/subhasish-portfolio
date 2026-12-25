import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Subhasish Padhi — AI Engineer | Generative AI, Agentic Systems & Voice AI",
  description:
    "Portfolio of Subhasish Padhi, AI Engineer specializing in production RAG platforms, LangGraph & IBM CUGA multi-agent orchestration, and real-time multilingual Voice AI.",
  keywords: [
    "Subhasish Padhi",
    "AI Engineer",
    "Generative AI",
    "RAG",
    "LangGraph",
    "IBM CUGA",
    "Voice AI",
    "FastAPI",
    "ChromaDB",
    "Neo4j",
  ],
  openGraph: {
    title: "Subhasish Padhi — AI Engineer",
    description:
      "Taking Generative AI solutions from idea to production: hybrid RAG, governed multi-agent workflows, and real-time speech-to-speech systems.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05070e] text-slate-100">
        {children}
      </body>
    </html>
  );
}
