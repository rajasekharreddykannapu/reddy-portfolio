import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  defaultOgImage,
  defaultTitle,
  homeDescription,
  siteUrl,
  titleTemplate,
} from "@/lib/seo";
import MotionProvider from "@/components/MotionProvider";
import ScrollProgress from "@/components/ScrollProgress";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: titleTemplate,
  },
  description: homeDescription,
  keywords: [
    "Engineering Manager",
    "Principal Engineer",
    "AI Builder",
    "Software Architecture",
    "Microservices",
    "Distributed Systems",
    ".NET",
    "Azure",
    "Angular",
    "Endurance Running",
    "Kannapu Rajasekhar Reddy",
  ],
  authors: [{ name: "Kannapu Rajasekhar Reddy", url: siteUrl }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: defaultTitle,
    description: homeDescription,
    siteName: "Kannapu Rajasekhar Reddy",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: homeDescription,
    images: [defaultOgImage.url],
  },
};

const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.classList.add("light");}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${geist.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#about"
          className="absolute left-[-9999px] top-0 z-100 rounded-md bg-accent px-3 py-2 text-sm font-medium text-accent-foreground focus:left-3 focus:top-3"
        >
          Skip to content
        </a>
        <JsonLd />
        <MotionProvider>
          <ScrollProgress />
          {children}
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
