import { Baloo_2, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Baloo_2({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600"],
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Yoga Shanty Ubud — Made to move",
  description:
    "Yoga and activewear designed in Ubud, Bali. Explore bamboo tops, leggings, flares and jumpsuits from Yoga Shanty.",
  icons: { icon: "/images/logo-black.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
