import type { Metadata, Viewport } from "next";
import { Pixelify_Sans, Poppins, VT323 } from "next/font/google";
import Script from "next/script";
import { WINTER } from "@/lib/siteConfig";
import { GA_ID, GA_SCRIPT, GTM_ID, GTM_SCRIPT, THEME_SCRIPT } from "@/lib/headScripts";
// Order matters: later files win where rules or keyframes share a name.
import "./globals.css";
import "./styles/navbar.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/projects.css";
import "./styles/skills.css";
import "./styles/contact.css";
import "./styles/contact-fab.css";
import "./styles/sections.css";
import "./styles/winter.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-vt323",
});

const pixelify = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  variable: "--font-pixelify",
});

const title = "Meetraj Parmar | Full Stack Developer";
const socialDescription =
  "Full Stack Developer specializing in React, Node.js, and modern web technologies. Building production-ready applications with seamless user experiences.";

export const metadata: Metadata = {
  metadataBase: new URL("https://meetrajparmar.in/"),
  title,
  description:
    "Meetraj Parmar - Full Stack Developer. Specializing in React, Node.js, Next.js, and modern web development. View my portfolio of production-ready web applications.",
  keywords:
    "Meetraj Parmar, Full Stack Developer, React Developer, Node.js, Next.js, TypeScript, Web Developer, Android Developer, Desktop Application Developer, Portfolio",
  authors: [{ name: "Meetraj Parmar" }],
  verification: { google: "cMFfPS1CjUHE0J5EeJk0gzhzHqhtRs-yNcybmzeitQ0" },
  alternates: { canonical: "https://meetrajparmar.in/" },
  manifest: "/manifest.json",
  icons: {
    icon: { url: "/favicon.png", type: "image/png" },
    apple: "/logo192.png",
  },
  openGraph: {
    type: "website",
    url: "https://meetrajparmar.in/",
    title,
    description: socialDescription,
    images: "https://meetrajparmar.in/logo512.png",
  },
  twitter: {
    card: "summary",
    title,
    description: socialDescription,
    images: "https://meetrajparmar.in/logo512.png",
  },
  other: { "twitter:url": "https://meetrajparmar.in/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12162e",
};

// Only the deployed build reports analytics, so local work isn't counted.
const analyticsEnabled = process.env.NODE_ENV === "production";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The theme script adds a class to <html> before React hydrates.
    <html
      lang="en"
      className={`${poppins.variable} ${vt323.variable} ${pixelify.variable}${WINTER ? " winter" : ""}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        {analyticsEnabled && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}
        {children}
        {analyticsEnabled && (
          <>
            <Script id="gtm">{GTM_SCRIPT}</Script>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <Script id="gtag">{GA_SCRIPT}</Script>
          </>
        )}
      </body>
    </html>
  );
}
