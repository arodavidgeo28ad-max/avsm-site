import type { Metadata } from "next";
import { Montserrat, Poppins, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LOCAL_BUSINESS_JSON_LD } from "@/lib/siteConfig";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "800"],
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "AVSM GROUPS | Two Worlds. One Vision.",
  description: "Pioneering excellence across construction, real estate development, bulk material logistics, and interactive gaming arenas.",
  keywords: [
    "AVSM Groups",
    "AVSM Construction",
    "AVSM Gaming Arena",
    "Real Estate Tirunelveli",
    "Material Supply Tamil Nadu",
    "Luxury Construction Packages",
    "FIFA 24 Tournament Tirunelveli",
    "RERA Plots Tirunelveli"
  ],
  openGraph: {
    title: "AVSM GROUPS | Two Worlds. One Vision.",
    description: "Pioneering excellence across construction, real estate development, bulk material logistics, and interactive gaming arenas.",
    type: "website",
    locale: "en_US",
    url: "https://www.avsmgroups.com",
    siteName: "AVSM Groups",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAqBy_j6pkJiW8LcqrF9KM3fDY4QBeI9ERy3ManXV3ULHMqNBfDmVwoyUhLMJDENTaGR4BgTr6JJgXiiiKb6jGG-FuXzreBIW5FVItD4ZmXN5edvVT6lD4A7hxAGeF7t3emYZL3WS9ut3lkb5qSgpPHMtt0BK4pE2gExpPZhlGC82Snxaqo0mnilngw_2forgWVNz5Ar2YL5Ueb5IOVNDLuI_fxuotA2pFMNNRBhYxwZbaQDRqihNZZpvMcXToPdKtSI4v-FVUoBno",
        width: 1200,
        height: 630,
        alt: "AVSM Groups Home Showcase",
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "AVSM GROUPS | Two Worlds. One Vision.",
    description: "Pioneering excellence across construction, real estate development, bulk material logistics, and interactive gaming arenas.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD),
          }}
        />
      </head>
      <body
        className={`${montserrat.variable} ${poppins.variable} ${inter.variable} bg-background text-on-background antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
