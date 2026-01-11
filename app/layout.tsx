import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const _inter = Inter({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Atul Shukla | Software Developer",
  description:
    "Software Developer | System Designer | Research Enthusiast - Personal portfolio showcasing projects, research, and blog posts.",
  keywords: ["Atul Shukla", "Software Developer", "System Designer", "Research", "Portfolio"],
  authors: [{ name: "Atul Shukla" }],
  icons : "/ceo.jpg",
  openGraph: {
    title: "Atul Shukla | Software Developer",
    description: "Software Developer | System Designer | Research Enthusiast",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
