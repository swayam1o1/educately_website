import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-quote",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Educately AI | Curriculum-Aware AI Tutoring",
  description: "Educately AI maps AI tutoring directly to each district's curriculum. Every student deserves a tutor who knows their school.",
  keywords: ["Educately AI", "AI Tutoring", "District Curriculum Mapping", "Socratic AI Engine", "FCPS", "MCPS", "DCPS"],
  authors: [{ name: "Jayaram Srinivasan", url: "https://educately.ai" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`light ${plusJakarta.variable} ${spaceGrotesk.variable} ${playfairDisplay.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
