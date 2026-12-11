import { HeroBackdrop } from "@/components/motion/HeroBackdrop";
import { Magnetic } from "@/components/motion/Magnetic";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { GITHUB_URL } from "./content";
import { SiteButton } from "./SiteButton";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="container-site pb-24 sm:pb-32">
      <div className="relative isolate overflow-hidden rounded-2xl border border-line bg-surface-1 px-6 py-20 text-center sm:px-12 sm:py-28">
        <HeroBackdrop className="-z-10 opacity-80" />
        <Reveal y={10}>
          <p className="eyebrow">Start in paper</p>
        </Reveal>
        <SplitText
          as="h2"
          id="cta-title"
          text="Trade the plan, *not the mood.*"
          className="mx-auto mt-5 max-w-4xl text-display-xl font-semibold"
          stagger={0.06}
        />
        <Reveal delay={0.3} y={14}>
          <p className="mx-auto mt-6 max-w-xl text-lead text-fg-secondary">
            Open the terminal, connect nothing, and start researching on live crypto and FX data in seconds.
          </p>
        </Reveal>
        <Reveal delay={0.45} y={14}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Magnetic>
              <SiteButton href="/terminal" size="lg">
                Launch Terminal
              </SiteButton>
            </Magnetic>
            <SiteButton href={GITHUB_URL} size="lg" variant="outline" external>
              View source
            </SiteButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
