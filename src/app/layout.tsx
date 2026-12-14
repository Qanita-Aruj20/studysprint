import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const display = Fredoka({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with the Leitner method. No login; all decks are public.",
};

export const viewport: Viewport = {
  themeColor: "#FCE7EE",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="wordmark">
            <span className="wordmark-mark" aria-hidden="true" />
            StudySprint
          </Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
