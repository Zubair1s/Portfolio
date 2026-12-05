import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, JetBrains_Mono, Newsreader } from "next/font/google";
import { bootScript } from "@/lib/desk-bus";
import { profile } from "@/lib/profile";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
});
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

const description =
  "Zubair Ahmed: CS at FAST NUCES ('26). ML engineer, systems builder and competitive programmer. 1st place at FPSC 2025, ICPC Asia Regional contestant.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: "Zubair Ahmed — ML engineer & systems builder",
  description,
  openGraph: {
    title: "Zubair Ahmed — research notebook",
    description,
    url: profile.site,
    siteName: "Zubair Ahmed",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Zubair Ahmed — research notebook", description },
};

export const viewport: Viewport = {
  themeColor: "#120d09",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-lamp="night"
      suppressHydrationWarning
      className={`${fraunces.variable} ${newsreader.variable} ${caveat.variable} ${mono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
