import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FENIA — Fenotipare digitală pentru ameliorarea plantelor",
  description:
    "FENIA dezvoltă și validează experimental o tehnologie de fenotipare digitală a culturilor de câmp, care combină achiziția de imagini prin dronă, modele de inteligență artificială și o platformă digitală de interpretare.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
