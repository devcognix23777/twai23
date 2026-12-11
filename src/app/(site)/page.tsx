import { Architecture } from "@/components/home/Architecture";
import { EngineStory } from "@/components/home/EngineStory";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { MarketsSection } from "@/components/home/MarketsSection";
import { Principles } from "@/components/home/Principles";
import { SiteFooter } from "@/components/home/SiteFooter";
import { SiteNav } from "@/components/home/SiteNav";
import { StatsBand } from "@/components/home/StatsBand";
import { TickerMarquee } from "@/components/home/TickerMarquee";

export default function HomePage() {
  return (
    <>
      <SiteNav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <div className="mt-14 sm:mt-20">
          <TickerMarquee />
        </div>
        <StatsBand />
        <Architecture />
        <EngineStory />
        <MarketsSection />
        <Principles />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
