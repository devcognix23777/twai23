"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon";
import { LogoMark, Wordmark } from "./Logo";
import { NAV, isActive } from "./nav";

const GROUPS = ["Command", "Trade", "Analyse", "Operate"] as const;

/** Icon rail on tablet (md), full sidebar on laptop+ (lg). Hidden on mobile. */
export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-bg md:flex md:w-[72px] lg:w-sidebar">
      <Link href="/" className="flex h-topbar items-center gap-2.5 border-b border-line px-5 md:justify-center md:px-0 lg:justify-start lg:px-5">
        <LogoMark size={26} />
        <span className="hidden lg:inline">
          <Wordmark />
        </span>
        <span className="sr-only lg:hidden">TradingWave AI home</span>
      </Link>
      <nav aria-label="Primary" className="flex-1 overflow-y-auto px-3 py-5">
        {GROUPS.map((g) => (
          <div key={g} className="mb-5">
            <p className="eyebrow mb-2 hidden px-3 text-[10.5px] lg:block">{g}</p>
            <ul className="flex flex-col gap-0.5">
              {NAV.filter((n) => n.group === g).map((n) => {
                const active = isActive(pathname, n.href);
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      aria-current={active ? "page" : undefined}
                      title={n.label}
                      className={cn(
                        "group relative flex h-9 items-center gap-3 rounded-lg px-3 text-[13.5px] font-medium tracking-[-0.01em] transition-colors duration-fast md:justify-center lg:justify-start",
                        active ? "bg-surface-1 text-fg shadow-sm ring-1 ring-line" : "text-fg-secondary hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      {active ? (
                        <span className="absolute -left-3 top-2 h-5 w-[2px] rounded-r bg-brand-violet" aria-hidden />
                      ) : null}
                      <Icon name={n.icon} size={17} className={active ? "text-brand-violet-text" : "text-fg-muted group-hover:text-fg-secondary"} />
                      <span className="md:sr-only lg:not-sr-only">{n.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="hidden border-t border-line p-4 lg:block">
        <p className="text-[11px] leading-relaxed text-fg-muted">
          Research &amp; paper trading. Live execution only through your own broker account.
        </p>
      </div>
    </aside>
  );
}
