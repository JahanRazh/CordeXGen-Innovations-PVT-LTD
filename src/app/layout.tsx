import type { Metadata } from "next";
import "./globals.css";
import { FirebaseAnalytics } from "@/components/FirebaseAnalytics";
import { getSiteUrl } from "@/lib/siteUrl";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "CordeXGen Innovations",
  title: {
    default: "CordeXGen Innovations (PVT) LTD | Digital Technology Agency",
    template: "%s | CordeXGen Innovations (PVT) LTD",
  },
  description:
    "CordeXGen Innovations (PVT) LTD transforms ambitious ideas into high-impact digital products: Next.js web platforms, mobile apps, enterprise software, and applied AI.",
  keywords: [
    "CordeXGen Innovations",
    "Web Development",
    "Mobile App Development",
    "Custom Software Development",
    "Applied AI Solutions",
    "Next.js Agency",
    "Digital Technology Agency",
    "Sri Lanka Software Company",
  ],
  authors: [{ name: "CordeXGen Innovations (PVT) LTD" }],
  creator: "CordeXGen Innovations (PVT) LTD",
  publisher: "CordeXGen Innovations (PVT) LTD",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/logo/logo XGen.png",
    shortcut: "/images/logo/logo XGen.png",
    apple: "/images/logo/logo XGen.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "CordeXGen Innovations (PVT) LTD",
    title: "CordeXGen Innovations (PVT) LTD | Digital Technology Agency",
    description:
      "Building the future of digital innovation—web platforms, mobile apps, enterprise software, and applied AI.",
    images: [
      {
        url: "/images/about-studio.jpg",
        width: 1200,
        height: 900,
        alt: "CordeXGen Innovations Digital Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CordeXGen Innovations (PVT) LTD | Digital Technology Agency",
    description:
      "Web platforms, mobile apps, custom enterprise software, and applied AI built to scale.",
    images: ["/images/about-studio.jpg"],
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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "CordeXGen Innovations",
      alternateName: ["CordeXGen", "CordeXGen Innovations (PVT) LTD"],
      url: `${siteUrl}/`,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "CordeXGen Innovations (PVT) LTD",
      url: siteUrl,
      logo: `${siteUrl}/images/logo/CordeXGen%20Full%20Logo%20.png`,
      email: "hello@cordexgen.com",
      description:
        "Digital innovation and software engineering studio specializing in web platforms, mobile applications, custom software, and applied AI.",
    },
  ];

  return (
    <html lang="en" data-theme="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <FirebaseAnalytics />
        {children}
      </body>
    </html>
  );
}
