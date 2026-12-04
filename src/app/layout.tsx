import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GDG On Campus VTU — Build Hour",
    template: "%s | GDG On Campus VTU Build Hour",
  },
  description:
    "A community-powered space where developers at GDG On Campus VTU build, learn, submit, and share real projects through Build Hour sessions.",
  keywords: [
    "GDG On Campus VTU",
    "Build Hour",
    "Google Developer Groups",
    "student developers",
    "machine learning",
    "AI",
    "open source",
    "community projects",
  ],
  openGraph: {
    title: "GDG On Campus VTU — Build Hour",
    description:
      "Build. Learn. Submit. Share. A community-powered platform for GDG On Campus VTU Build Hour projects.",
    type: "website",
    locale: "en_IN",
    siteName: "GDG On Campus VTU Build Hour",
  },
  metadataBase: new URL("https://gdgoc-vtu-build-hour.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-md focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
