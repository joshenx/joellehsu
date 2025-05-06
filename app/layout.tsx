import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Libre_Caslon_Display, Inter } from "next/font/google";
import Footer from "./components/footer";
import { Navbar } from "./components/nav";
import MagnetLines from "./components/magnet-lines";
import "./global.css";
import { baseUrl } from "./sitemap";
import Noise from "./components/noise-overlay";
import ClickSpark from "./components/click-spark";
import Dither from "./components/dither";
import ImageBg from "./components/sections/hero/image-bg";
import { CursorProvider } from "./components/Cursor/context/CursorContext";
import ScrollProgress from "./components/scroll-progress";

const librecaslon = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-libre-caslon",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Joelle Hsu | Violist",
    template: "%s | Joelle Hsu",
  },
  description:
    "Singaporean violist Joelle Hsu, pursuing her master's at Juilliard, has performed with orchestras including the Baden-Baden Philharmonie and received the PIRASTRO Award at the 2024 Carl Flesch Akademie.",
  openGraph: {
    title: "Joelle Hsu | Violist",
    description:
      "Singaporean violist Joelle Hsu, pursuing her master's at Juilliard, has performed with orchestras including the Baden-Baden Philharmonie and received the PIRASTRO Award at the 2024 Carl Flesch Akademie.",
    url: baseUrl,
    siteName: "Joelle Hsu Portfolio",
    locale: "en_US",
    type: "website",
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
  twitter: {
    card: "summary_large_image",
    title: "Joelle Hsu | Violist",
    description:
      "Singaporean violist Joelle Hsu, pursuing her master's at Juilliard, has performed with orchestras including the Baden-Baden Philharmonie and received the PIRASTRO Award at the 2024 Carl Flesch Akademie.",
  },
  authors: [{ name: "Joelle Hsu" }],
  creator: "Joelle Hsu",
  keywords: [
    "Joelle Hsu",
    "Violist",
    "Soloist",
    "Singapore",
    "Oslo",
    "Music",
    "Orchestra",
    "Performance Videos",
    "Chamber Music",
    "Classical Music",
    "Viola Performance",
    "Concert Videos",
  ],
};

const cx = (...classes) => classes.filter(Boolean).join(" ");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cx(
        "text-[#E8E8E8] bg-black",
        librecaslon.variable,
        inter.variable
      )}
    >
      <body className="antialiased max-w-xl mx-4 mt-8 md:ml-32 lg:ml-40 xl:ml-96 relative">
        <ScrollProgress />
        <div className="fixed z-10 opacity-40">
          <Noise />
        </div>
        <div className="fixed inset-0 -z-10  max-h-[1080px] overflow-hidden ">
          <ImageBg />
        </div>
        <main className="flex-auto min-w-0 mt-6 flex flex-col px-2 lg:px-0 relative">
          <CursorProvider>
            <Navbar />
            {children}
            <Footer />
            <Analytics />
            <SpeedInsights />
          </CursorProvider>
        </main>
      </body>
    </html>
  );
}
