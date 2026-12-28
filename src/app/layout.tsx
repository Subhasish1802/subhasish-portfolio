import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subhasish Padhi | AI Engineer + Developer",
  description:
    "AI Engineer taking Generative AI solutions from idea to production — Hybrid RAG, governed multi-agent systems (LangGraph & IBM CUGA), and real-time Voice AI.",
  openGraph: {
    title: "Subhasish Padhi | AI Engineer + Developer",
    description:
      "Production RAG, governed multi-agent orchestration, and real-time multilingual Voice AI.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#111111] text-[#cccccc] selection:bg-[#00e5ff] selection:text-[#111111]">
        {children}
      </body>
    </html>
  );
}
