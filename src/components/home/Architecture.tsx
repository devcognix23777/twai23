"use client";
import Link from "next/link";
import { AgentGlyph } from "@/components/common/AgentGlyph";
import { DrawLine } from "@/components/motion/DrawLine";
import { RevealGroup, RevealItem, Reveal } from "@/components/motion/Reveal";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon";
import { StatusDot, type DotState } from "@/components/ui/StatusDot";
import { useAgents } from "@/lib/hooks/useAgents";
import type { AgentState } from "@/lib/agents";
import { AGENT_DETAIL, AGENT_ORDER } from "./content";
import { SectionHeading } from "./SectionHeading";

const DOT: Record<AgentState, DotState> = {
  idle: "idle",
  processing: "processing",
  connected: "connected",
  degraded: "degraded",
  error: "error",
  not_configured: "not_configured",
};

/** Bus connector between tiers: a spine that draws down, then a rail that draws outwards, with a travelling pulse. */
function Connector({ cols }: { cols: 2 | 4 }) {
  return (
    <div aria-hidden className="relative mx-auto h-12 w-full">
      <div className="absolute left-1/2 top-0 h-1/2 -translate-x-1/2">
        <DrawLine axis="y" origin="start" duration={0.6} />
      </div>
      <div className={cn("absolute top-1/2", cols === 4 ? "inset-x-[12.5%]" : "inset-x-1/4")}>
        <DrawLine axis="x" origin="center" delay={0.35} duration={0.9} />
        <span className="absolute inset-0 overflow-hidden">
          <span className="absolute inset-y-0 left-0 w-1/3 animate-travel-x bg-gradient-to-r from-transparent via-brand-violet/70 to-transparent" />
        </span>
      </div>
      {Array.from({ length: cols }, (_, i) => (
        <div
          key={i}
          className="absolute bottom-0 top-1/2"
          style={{ left: `${((i + 0.5) / cols) * 100}%` }}
        >
          <DrawLine axis="y" origin="start" delay={0.8 + i * 0.06} duration={0.5} />
        </div>
      ))}
    </div>
  );
}

/** "One core. Eight agents." — the architecture, faithful to the product diagram. */
export function Architecture() {
  const live = useAgents();
  const byId = new Map(live?.agents.map((a) => [a.id, a]) ?? []);

  return (
    <section id="agents" aria-labelledby="agents-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          id="agents-title"
          eyebrow="Architecture"
          title="One core. *Eight* agents."
          lead="A central intelligence orchestrates eight specialists, each owning one job end-to-end — all running on a single unified trading engine. Status below is read live from each subsystem in your browser."
        />

        <div className="mx-auto mt-16 max-w-5xl">
          {/* Core */}
          <Reveal y={20}>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-inverse px-6 py-8 text-center text-fg-inverse dark:bg-surface-2 dark:text-fg sm:py-10">
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_120%_at_50%_0%,rgb(var(--brand-violet)/0.35),transparent_70%)]" />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">Orchestration layer</p>
                <h3 className="mt-3 text-display-sm font-semibold tracking-tight text-fg-inverse dark:text-fg">TradingWave AI Core</h3>
                <p className="mt-2 text-[15px] opacity-80">Central intelligence and orchestration</p>
                {live ? (
                  <p className="mt-4 inline-flex items-center gap-2 rounded-pill bg-white/10 px-3 py-1 text-[12px]">
                    <span className={cn("h-1.5 w-1.5 rounded-full", live.core.state === "connected" ? "bg-[rgb(64_205_140)]" : live.core.state === "error" ? "bg-[rgb(255_120_130)]" : "bg-[rgb(240_180_90)]")} aria-hidden />
                    {live.core.headline}
                  </p>
                ) : null}
              </div>
            </div>
          </Reveal>

          <div className="hidden lg:block"><Connector cols={4} /></div>
          <div className="lg:hidden"><Connector cols={2} /></div>

          {/* Agents: 2 columns like the diagram, 4 on wide screens (same reading order). */}
          <RevealGroup className="grid grid-cols-2 gap-3 lg:grid-cols-4" stagger={0.06}>
            {AGENT_ORDER.map((id) => {
              const a = AGENT_DETAIL[id];
              const s = byId.get(id);
              return (
                <RevealItem key={id} className="h-full">
                  <Link
                    href={a.href}
                    className="group relative flex h-full flex-col rounded-xl border border-line bg-surface-1 p-4 transition-[transform,box-shadow,border-color] duration-slow ease-out-expo hover:-translate-y-1 hover:border-line-strong hover:shadow-md focus-visible:-translate-y-1 sm:p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <AgentGlyph id={id} size={34} />
                      <Icon name="arrowUpRight" size={15} className="text-fg-muted opacity-0 transition-[opacity,transform] duration-slow ease-out-expo group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    </div>
                    <h3 className="mt-4 text-[15px] font-semibold tracking-tight sm:text-[16px]">{a.name}</h3>
                    <p className="mt-0.5 text-[13px] text-fg-secondary">{a.role}</p>
                    <p className="mt-3 hidden text-[13px] leading-relaxed text-fg-muted sm:block">{a.detail}</p>
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                      {s ? <StatusDot state={DOT[s.state]} /> : <span className="eyebrow">—</span>}
                      <span className="sr-only">{s?.summary}</span>
                      <span className="hidden text-[12px] font-medium text-fg-secondary transition-colors group-hover:text-fg xl:inline">{a.cta}</span>
                    </div>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <div className="hidden lg:block"><Connector cols={4} /></div>
          <div className="lg:hidden"><Connector cols={2} /></div>

          {/* Engine */}
          <Reveal y={20}>
            <a
              href="#engine"
              className="group block rounded-2xl border border-line bg-surface-2 px-6 py-8 text-center transition-colors duration-slow hover:border-line-strong sm:py-10"
            >
              <p className="eyebrow">Execution layer</p>
              <h3 className="mt-3 text-display-sm font-semibold tracking-tight">Unified Trading Engine</h3>
              <p className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[15px] text-fg-secondary">
                <span>Research</span>
                <span aria-hidden className="hidden text-fg-muted sm:inline">·</span>
                <span>Paper Trading</span>
                <span aria-hidden className="hidden text-fg-muted sm:inline">·</span>
                <span>Live Execution</span>
              </p>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
