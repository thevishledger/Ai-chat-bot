import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gemini AI Q&A — Vishesh Srivastava",
  description:
    "Ask anything, know everything. An AI chat app powered by Google Gemini, built with Next.js and TypeScript.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
