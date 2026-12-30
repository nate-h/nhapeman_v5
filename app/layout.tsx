import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import ParallaxSpace from "@/components/space/ParallaxSpace";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://nhapeman.com";
const siteDescription =
  "Senior Software Engineer with 12+ years of experience building systems across defense hardware test automation, embedded Linux, ML pipelines, and real-time visualization.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Nathanial Hapeman | Senior Software Engineer",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nathanial Hapeman | Senior Software Engineer",
    description: siteDescription,
    url: siteUrl,
    siteName: "Nathanial Hapeman",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/space-bg-banner.jpg",
        width: 1260,
        height: 630,
        alt: "Nathanial Hapeman Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nathanial Hapeman | Senior Software Engineer",
    description: siteDescription,
    images: ["/space-bg-banner.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nathanial Hapeman",
  jobTitle: "Senior Software Engineer",
  url: siteUrl,
  sameAs: ["https://github.com/nate-h", "https://www.linkedin.com/in/nhapeman/"],
  worksFor: {
    "@type": "Organization",
    name: "Anduril Industries",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of California, Riverside",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950`}>
        {/* Fixed background image layer (avoids iOS background-attachment: fixed jank) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-repeat bg-auto pointer-events-none"
          style={{ backgroundImage: 'url("/logos/space-bg.png")' }}
        />
        <ParallaxSpace />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
