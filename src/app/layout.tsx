import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { portfolioData } from "@/data/portfolioData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { personal } = portfolioData;

const SITE_URL = "https://protofilo-xi.vercel.app";
const TITLE = `${personal.name} — Backend Engineer | PostgreSQL, Laravel & AI Automation | Founder, Botify-Agents`;
const DESCRIPTION =
  "Portfolio of Youssef Mohamad, a Backend Engineer in Egypt who builds multi-tenant SaaS, event-driven automation with n8n and WhatsApp Cloud API, and high-performance PostgreSQL systems. Founder of Botify-Agents.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Youssef Mohamad",
  },
  description: DESCRIPTION,
  keywords: [
    "Youssef Mohamad",
    "Backend Engineer",
    "Backend Developer Egypt",
    "PostgreSQL",
    "PL/pgSQL",
    "Laravel Developer",
    "PHP",
    "n8n Developer",
    "WhatsApp Cloud API",
    "Multi-Tenant SaaS",
    "Event-Driven Architecture",
    "AI Automation",
    "Botify-Agents",
    "Dextra-tech",
    "portfolio",
  ],
  authors: [{ name: personal.name, url: personal.github }],
  creator: personal.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: `${personal.name} — Portfolio`,
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#090A0F] text-[#F4F4F5] selection:bg-[#1E222D] selection:text-[#F4F4F5]`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
