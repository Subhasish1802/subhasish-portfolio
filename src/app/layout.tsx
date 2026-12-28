import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subhasish Padhi — AI Engineer",
  description:
    "AI Engineer taking Generative AI from idea to production: Hybrid RAG platforms, governed multi-agent systems (LangGraph & IBM CUGA), and real-time Voice AI.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} dark h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#0f172a] leading-relaxed text-slate-400 selection:bg-teal-300 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}
