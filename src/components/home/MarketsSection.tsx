import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { MARKETS } from "./content";
import { SectionHeading } from "./SectionHeading";

export function MarketsSection() {
  return (
    <section id="markets" aria-labelledby="markets-title" className="scroll-mt-20 border-t border-line py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="markets-title"
          eyebrow="Coverage"
          title="Every market, *one* terminal."
          lead="Crypto and FX work the moment you open the app — no keys. Indian markets come from the broker account you already have."
        />
        <RevealGroup className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3" stagger={0.1}>
          {MARKETS.map((m) => (
            <RevealItem key={m.id} className="group flex flex-col bg-surface-1 p-6 transition-colors duration-slow hover:bg-surface-2/60 sm:p-8">
              <p className="eyebrow">{m.label}</p>
              <p className="mt-6 text-display-md font-semibold tracking-tight text-fg">{m.wordmark}</p>
              <p className="num mt-2 text-[12px] text-fg-muted">{m.feed}</p>
              <p className="mt-6 text-[14.5px] leading-relaxed text-fg-secondary">{m.body}</p>
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-8" aria-label={`${m.label} examples`}>
                {m.tags.map((t) => (
                  <li key={t} className="num rounded-pill border border-line px-2.5 py-1 text-[11.5px] text-fg-secondary">
                    {t}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
