import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with the Leitner method. No login; all decks are public.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/">StudySprint</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
