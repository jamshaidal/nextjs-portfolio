import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://acrosshub.dev"),
  title: {
    default: "Muhammad Jamshaid Ali | Full Stack Developer & AI Engineer",
    template: "%s | Acrosshub by Jsites",
  },
  description:
    "A premium cinematic developer portfolio for Muhammad Jamshaid Ali, full stack developer, AI engineer, software engineer, and UI/UX developer.",
  applicationName: "Acrosshub by Jsites",
  authors: [{ name: "Muhammad Jamshaid Ali", url: "https://acrosshub.dev" }],
  creator: "Muhammad Jamshaid Ali",
  publisher: "Jsites",
  keywords: [
    "Muhammad Jamshaid Ali",
    "Full Stack Developer",
    "AI Engineer",
    "Software Engineer",
    "UI UX Developer",
    "Next.js Portfolio",
    "React Developer",
    "Acrosshub",
    "Jsites",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://acrosshub.dev",
    siteName: "Acrosshub by Jsites",
    title: "Muhammad Jamshaid Ali | Full Stack Developer & AI Engineer",
    description:
      "Premium cinematic developer portfolio showcasing full-stack projects, AI experiments, software engineering, and UI/UX systems.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Acrosshub by Jsites cinematic developer portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Jamshaid Ali | Full Stack Developer & AI Engineer",
    description:
      "Premium cinematic developer portfolio showcasing full-stack projects, AI experiments, software engineering, and UI/UX systems.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-cyan-300 focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-slate-950"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
