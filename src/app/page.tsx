import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Metrics from "@/components/sections/Metrics";
import Work from "@/components/sections/Work";
import Experience from "@/components/sections/Experience";
import About from "@/components/sections/About";
import RunningTeaser from "@/components/sections/RunningTeaser";
import FieldNotes from "@/components/sections/FieldNotes";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Metrics />
        <Work />
        <Experience />
        <RunningTeaser />
        <FieldNotes />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
