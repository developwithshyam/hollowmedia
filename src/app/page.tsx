import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import HeroArt from "@/components/art/HeroArt";
import Ticker from "@/components/ui/Ticker";
import Intro from "@/components/sections/Intro";
import Work from "@/components/sections/Work";
import Services from "@/components/sections/Services";
import Principles from "@/components/sections/Principles";
import Approach from "@/components/sections/Approach";
import About from "@/components/sections/About";
import Statement from "@/components/sections/Statement";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * Home flow, top to bottom:
 * hero → pinned brand statement → capability marquee → featured work →
 * services → principles → approach → about (stats, globe, toolbox) → statement
 * → contact.
 */
export default function Home() {
  return (
    <>
      <Hero art={<HeroArt />} />
      <Intro />
      <Ticker />
      <Work />
      <Services />
      <Principles />
      <Approach />
      <About />
      <Statement />
      <Contact />
    </>
  );
}
