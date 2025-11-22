import { Analytics } from "@vercel/analytics/next";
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
import SmoothScroll from "./components/smooth-scroll";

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
    "Juilliard-trained violist Joelle Hsu performs internationally as soloist and orchestral musician. Based between Singapore and Oslo, she appears with the Singapore Symphony Orchestra, Baden-Baden Philharmonie, and Oslo Filharmonien while studying under Lars Anders Tomter.",
  openGraph: {
    title: "Joelle Hsu | Violist",
    description:
      "Juilliard-trained violist Joelle Hsu performs internationally as soloist and orchestral musician. Based between Singapore and Oslo, she appears with the Singapore Symphony Orchestra, Baden-Baden Philharmonie, and Oslo Filharmonien while studying under Lars Anders Tomter.",
    url: baseUrl,
    siteName: "Joelle Hsu Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/dark-smile.png",
        width: 1200,
        height: 630,
        alt: "Joelle Hsu | Violist",
      },
    ],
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
      "Juilliard-trained violist Joelle Hsu performs internationally as soloist and orchestral musician. Based between Singapore and Oslo, she appears with the Singapore Symphony Orchestra, Baden-Baden Philharmonie, and Oslo Filharmonien.",
    images: ["/images/dark-smile.png"],
  },
  authors: [{ name: "Joelle Hsu" }],
  creator: "Joelle Hsu",
  keywords: [
    "Joelle Hsu",
    "Juilliard violist",
    "Violist soloist",
    "Singapore violist",
    "Oslo violist",
    "Classical musician",
    "Viola performance",
    "Chamber music",
    "Singapore Symphony Orchestra",
    "Baden-Baden Philharmonie",
    "Oslo Filharmonien",
    "Lars Anders Tomter",
    "Juilliard School graduate",
    "International soloist",
    "Professional violist",
    "Concert videos",
    "Classical music Singapore",
    "Hsin-Yun Huang",
    "Manchin Zhang",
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
        <SmoothScroll />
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
