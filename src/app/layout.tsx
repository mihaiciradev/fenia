import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FENIA — Fenotipare digitală pentru ameliorarea florii-soarelui",
  description:
    "FENIA dezvoltă și validează experimental o tehnologie de fenotipare digitală a culturilor de câmp, care combină achiziția de imagini prin dronă, modele de inteligență artificială și o platformă digitală de interpretare.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro" className={`${geistSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
