import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Meetraj Parmar | Full Stack Developer",
  description: "Full Stack Developer & AI Enthusiast from Surat, Gujarat. Building modern web applications with Next.js, TypeScript, and Node.js.",
  keywords: ["Meetraj Parmar", "Full Stack Developer", "Next.js", "TypeScript", "React", "Node.js", "Web Developer"],
  authors: [{ name: "Meetraj Parmar" }],
  openGraph: {
    title: "Meetraj Parmar | Full Stack Developer",
    description: "Full Stack Developer & AI Enthusiast from Surat, Gujarat. Building modern web applications with Next.js, TypeScript, and Node.js.",
    url: "https://meetrajparmar.in",
    siteName: "Meetraj Parmar Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Meetraj Parmar Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meetraj Parmar | Full Stack Developer",
    description: "Full Stack Developer & AI Enthusiast from Surat, Gujarat.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={poppins.variable}>
      <body style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Navbar />
          <main>{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
