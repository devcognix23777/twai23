import { CountUp } from "@/components/motion/CountUp";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { STATS } from "./content";

/** Counts derived from the real configuration (agent list, Binance universe, ECB pairs). */
export function StatsBand() {
  return (
    <section aria-label="TradingWave at a glance" className="container-site py-20 sm:py-24">
      <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {STATS.map((s) => (
          <RevealItem key={s.label} className="flex flex-col gap-2 bg-bg p-6 sm:p-8">
            <CountUp value={s.value} className="num text-display-lg font-medium tracking-tight text-fg" />
            <p className="text-[14px] font-medium text-fg">{s.label}</p>
            <p className="text-[13px] text-fg-muted">{s.note}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
