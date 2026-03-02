import type React from "react";
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const _inter = Inter({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

const baseUrl = "https://atul.life";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Atul Shukla | Software Developer & System Designer",
    template: "%s | Atul Shukla",
  },
  description:
    "Atul Shukla — Software Developer, System Designer & Research Enthusiast. Explore my portfolio, blog posts on Docker, CI/CD, database sharding, and open-source projects.",
  keywords: [
    "Atul Shukla",
    "Software Developer",
    "System Designer",
    "Research Enthusiast",
    "Portfolio",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Docker",
    "CI/CD",
    "DevOps",
    "Database Sharding",
    "GitHub Actions",
    "Cloud Computing",
    "AWS",
    "Google Cloud Platform",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Kubernetes",
  ],
  authors: [{ name: "Atul Shukla", url: baseUrl }],
  creator: "Atul Shukla",
  publisher: "Atul Shukla",
  icons: "/ceo.jpg",
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "Atul Shukla | Software Developer & System Designer",
    description:
      "Software Developer, System Designer & Research Enthusiast. Explore projects, blogs on Docker, CI/CD, database sharding, and more.",
    url: baseUrl,
    siteName: "Atul Shukla Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/ceo.jpg",
        width: 320,
        height: 320,
        alt: "Atul Shukla - Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atul Shukla | Software Developer & System Designer",
    description:
      "Software Developer, System Designer & Research Enthusiast. Explore projects, blogs, and research.",
    images: ["/ceo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your Google Search Console verification code here
    // google: "your-google-verification-code",
  },
};

// JSON-LD structured data for rich search results
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Atul Shukla",
  url: baseUrl,
  image: `${baseUrl}/ceo.jpg`,
  jobTitle: "Software Developer",
  description:
    "Software Developer, System Designer & Research Enthusiast building robust, scalable applications.",
  knowsAbout: [
    "Software Development",
    "System Design",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "React",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "AWS",
    "Google Cloud Platform",
  ],
  sameAs: [],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Atul Shukla Portfolio",
  url: baseUrl,
  description:
    "Personal portfolio and blog of Atul Shukla — Software Developer & System Designer.",
  author: {
    "@type": "Person",
    name: "Atul Shukla",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2699219088015803"
          crossOrigin="anonymous"
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
