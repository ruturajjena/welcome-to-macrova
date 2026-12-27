import { Day } from "@/components/Day";
import { Download } from "@/components/Download";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Insights } from "@/components/Insights";
import { Languages } from "@/components/Languages";
import { Looks } from "@/components/Looks";
import { Nav } from "@/components/Nav";
import { PaletteProvider } from "@/components/Palette";
import { Plans } from "@/components/Plans";
import { Scan } from "@/components/Scan";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Tiers } from "@/components/Tiers";
import { Train } from "@/components/Train";

/** Log it, learn from it, plan it, make it yours. */
export default function Home() {
  return (
    <PaletteProvider>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Day />
        <Scan />
        <Train />
        <Insights />
        <Plans />
        <Looks />
        <Languages />
        <Tiers />
        <Faq />
        <Download />
      </main>
      <Footer />
    </PaletteProvider>
  );
}
