import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { portfolioData } from "@/data/portfolioData";
import { SITE_URL } from "@/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { personal } = portfolioData;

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
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg text-fg selection:bg-line selection:text-fg`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
