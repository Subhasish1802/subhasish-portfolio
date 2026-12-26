import type { Metadata } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subhasish Padhi | AI Engineer Portfolio",
  description:
    "AI Engineer taking Generative AI solutions from idea to production — Hybrid RAG, LangGraph & IBM CUGA Agentic Systems, and Real-Time Voice AI.",
  openGraph: {
    title: "Subhasish Padhi | AI Engineer Portfolio",
    description:
      "Generative AI, Hybrid RAG, Governed Multi-Agent Systems, and Real-Time Voice AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#171c28] text-white">
        {children}
      </body>
    </html>
  );
}
