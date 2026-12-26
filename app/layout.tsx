import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "Noah Larsen — Technology & Business", template: "%s — Noah Larsen" },
  description: "Information Systems student and technology builder turning business needs into practical software, automation, and data solutions.",
  keywords: ["Noah Larsen", "Information Systems", "BYU", "Technology Consulting", "Software Engineering", "Product Management"],
  openGraph: { title: "Noah Larsen — Technology & Business", description: "I build technology that solves business problems.", type: "website", locale: "en_US", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "Noah Larsen — Technology & Business", description: "I build technology that solves business problems." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${inter.variable} ${manrope.variable}`}><body>{children}</body></html>;
}
