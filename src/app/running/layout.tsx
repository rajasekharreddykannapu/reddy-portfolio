import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import AthleteNav from "@/components/running/journal/JournalNav";
import AthleteFooter from "@/components/running/journal/JournalFooter";
import "./running.css";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-ra-display",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-ra-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ra-mono",
});

export default function RunningLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`running-athlete ${display.variable} ${body.variable} ${mono.variable} flex min-h-full flex-col`}
    >
      <AthleteNav />
      <div id="content" className="flex-1">
        {children}
      </div>
      <AthleteFooter />
    </div>
  );
}
