import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Features } from "@/components/sections/Features";
import { AIScanner } from "@/components/sections/AIScanner";
import { Walkthrough } from "@/components/sections/Walkthrough";
import { Analytics } from "@/components/sections/Analytics";
import { DashboardPreview } from "@/components/sections/DashboardPreview";
import { MealPlans } from "@/components/sections/MealPlans";
import { WorkoutPlans } from "@/components/sections/WorkoutPlans";
import { Tiers } from "@/components/sections/Tiers";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Languages } from "@/components/sections/Languages";
import { PreviewReel } from "@/components/sections/PreviewReel";
import { Reviews } from "@/components/sections/Reviews";
import { FAQ } from "@/components/sections/FAQ";
import { DownloadCTA } from "@/components/sections/DownloadCTA";
import { Footer } from "@/components/sections/Footer";

/**
 * Page order tells the story: hook → proof → capability → how the AI works →
 * where you see it → what you get → how to start.
 */
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Features />
        <AIScanner />
        <Walkthrough />
        <Analytics />
        <DashboardPreview />
        <MealPlans />
        <WorkoutPlans />
        <HowItWorks />
        <Tiers />
        <Languages />
        <PreviewReel />
        <Reviews />
        <FAQ />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
