import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PRINCIPLES } from "./content";
import { SectionHeading } from "./SectionHeading";

export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="border-t border-line py-24 sm:py-32">
      <div className="container-site grid grid-cols-1 gap-x-10 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              id="principles-title"
              eyebrow="Principles"
              title="Built to be *trusted*, not just used."
              lead="Trading software should never flatter you. These rules are enforced in code, not in marketing."
            />
          </div>
        </div>
        <RevealGroup className="flex flex-col lg:col-span-7" stagger={0.08}>
          {PRINCIPLES.map((p, i) => (
            <RevealItem key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[4rem_1fr]">
              <span className="num pt-1 text-[13px] text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-display-sm font-semibold">{p.title}</h3>
                <p className="mt-3 max-w-xl text-[15.5px] leading-relaxed text-fg-secondary">{p.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
