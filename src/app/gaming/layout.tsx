import type { Metadata } from "next";
import { Chakra_Petch } from "next/font/google";
import styles from "./gaming.module.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-ga-display",
});

export const metadata: Metadata = {
  title: "AVSM Gaming Arena | PS2, PS4, PS5 Pro & Gaming Café in Tirunelveli",
  description:
    "Play PS2 classics, PS4 Driving Simulator, PS4 and PS5 Pro multiplayer gaming with an in-house café at AVSM Gaming Arena, Palayamkottai, Tirunelveli. Open 9:00 AM – 11:00 PM.",
  openGraph: {
    title: "AVSM Gaming Arena | PS2, PS4, PS5 Pro & Gaming Café in Tirunelveli",
    description:
      "Console setups, transparent session pricing, in-house gaming café, and playtime slot enquiries at AVSM Gaming Arena, Tirunelveli.",
    type: "website",
  },
};

export default function GamingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${chakraPetch.variable} ${styles.gamingScope}`}>
      {children}
    </div>
  );
}
