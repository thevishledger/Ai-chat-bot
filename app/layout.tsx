import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});
import "./globals.css";

export const metadata: Metadata = {
  title: "Vishly — Learn anything, explained simply",
  description:
    "Vishly — an AI assistant built for students. Code, concepts, exams and applications explained in simple English, completely free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${jakarta.className} ${serif.variable} bg-[#0A0528] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
