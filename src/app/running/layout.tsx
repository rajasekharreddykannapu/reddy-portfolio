import { Barlow_Condensed, Inter } from "next/font/google";
import JournalNav from "@/components/running/journal/JournalNav";
import JournalFooter from "@/components/running/journal/JournalFooter";
import "./running.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rj-display",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-rj-body",
});

export default function RunningLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`running-journal ${barlow.variable} ${inter.variable} flex min-h-full flex-col`}>
      <JournalNav />
      <div id="content" className="flex-1">
        {children}
      </div>
      <JournalFooter />
    </div>
  );
}
