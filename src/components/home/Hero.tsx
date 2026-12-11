import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { Magnetic } from "@/components/motion/Magnetic";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { RotatingWords } from "@/components/motion/RotatingWords";
import { SplitText } from "@/components/motion/SplitText";
import { LiveChartCard } from "./LiveChartCard";
import { SiteButton } from "./SiteButton";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate pb-8 pt-28 sm:pt-32 lg:pt-36">
      <HeroBackdrop className="-z-10" />
      <div className="container-site grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-6 lg:pt-6 xl:col-span-6">
          <Reveal y={12} duration={0.8}>
            <p className="inline-flex items-center gap-2 rounded-pill border border-line bg-surface-1/70 py-1 pl-1 pr-3 text-[12.5px] text-fg-secondary backdrop-blur">
              <span className="rounded-pill bg-surface-inverse px-2 py-0.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.12em] text-fg-inverse">
                Open source
              </span>
              Multi-asset AI trading terminal
            </p>
          </Reveal>
          <SplitText
            as="h1"
            id="hero-title"
            text="The AI that trades with *discipline*."
            className="mt-7 text-display-xl font-semibold text-fg"
            delay={0.1}
          />
          <Reveal delay={0.55} y={16}>
            <p className="mt-6 flex flex-wrap items-baseline gap-x-2 text-display-sm font-medium text-fg-secondary">
              <span>One engine for</span>
              <RotatingWords words={["research.", "paper trading.", "live execution."]} wordClassName="serif-em text-fg" />
            </p>
          </Reveal>
          <Reveal delay={0.7} y={16}>
            <p className="mt-6 max-w-[34rem] text-lead text-fg-secondary">
              A central AI core orchestrating eight specialist agents across crypto, FX and Indian markets. Every number on
              screen is real — or clearly labelled as paper.
            </p>
          </Reveal>
          <Reveal delay={0.85} y={16}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnetic>
                <SiteButton href="/terminal" size="lg">
                  Launch Terminal
                </SiteButton>
              </Magnetic>
              <Magnetic strength={0.15}>
                <SiteButton href="#agents" size="lg" variant="outline" icon="arrowDown">
                  Explore agents
                </SiteButton>
              </Magnetic>
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-6 xl:col-span-6">
          <Reveal delay={0.35} y={40} duration={1.2}>
            <Parallax range={24}>
              <LiveChartCard />
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
