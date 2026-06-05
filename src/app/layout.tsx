import type { Metadata } from "next";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chandana Lingala — AI/ML Engineer",
  description:
    "Portfolio of Chandana Lingala — AI/ML Engineer building LLM- and RAG-powered systems with Python, FastAPI, and production ML pipelines.",
  openGraph: {
    title: "Chandana Lingala — AI/ML Engineer",
    description:
      "AI/ML Engineer building LLM- and RAG-powered systems, semantic search, and production ML pipelines.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chandana Lingala — AI/ML Engineer",
    description:
      "AI/ML Engineer building LLM- and RAG-powered systems, semantic search, and production ML pipelines.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-grid">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
