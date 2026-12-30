import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CursorProvider } from "@/components/CursorProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Jasmine Liu",
    template: "%s — Jasmine Liu",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans antialiased cursor-none">
        <Analytics />
        <CursorProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8 cursor-none">
            {children}
          </main>
          <Footer />
        </CursorProvider>
      </body>
    </html>
  );
}
