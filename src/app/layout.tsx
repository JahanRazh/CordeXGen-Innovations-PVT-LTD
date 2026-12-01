import type { Metadata } from "next";
import "./globals.css";
import { FirebaseAnalytics } from "@/components/FirebaseAnalytics";

export const metadata: Metadata = {
  title: "CordeXGen Innovations (PVT) LTD | Digital Technology Agency",
  description:
    "We transform ambitious ideas into high-impact digital products. Web platforms, mobile applications, custom enterprise software, and applied AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <FirebaseAnalytics />
        {children}
      </body>
    </html>
  );
}
