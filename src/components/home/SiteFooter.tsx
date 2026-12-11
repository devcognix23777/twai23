import Link from "next/link";
import { LogoMark, Wordmark } from "@/components/shell/Logo";
import { LegalFooter } from "@/components/shell/LegalFooter";
import { GITHUB_URL } from "./content";

const COLS = [
  {
    title: "Terminal",
    links: [
      { href: "/terminal", label: "Command Centre" },
      { href: "/markets", label: "Markets" },
      { href: "/paper", label: "Paper trading" },
      { href: "/portfolio", label: "Portfolio" },
    ],
  },
  {
    title: "Analyse",
    links: [
      { href: "/strategies", label: "Strategies" },
      { href: "/backtest", label: "Backtest" },
      { href: "/research", label: "Research" },
      { href: "/risk", label: "Risk" },
    ],
  },
  {
    title: "Operate",
    links: [
      { href: "/system", label: "System health" },
      { href: "/settings", label: "Settings & brokers" },
      { href: GITHUB_URL, label: "Source on GitHub", external: true },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="container-site grid grid-cols-2 gap-10 py-16 md:grid-cols-12">
        <div className="col-span-2 md:col-span-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <LogoMark size={26} />
            <Wordmark />
          </Link>
          <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-fg-secondary">
            One AI core. Eight agents. One engine for research, paper trading and live execution — on real market data only.
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title} className="md:col-span-2 lg:col-span-2">
            <p className="eyebrow">{c.title}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {c.links.map((l) => (
                <li key={l.href}>
                  {"external" in l && l.external ? (
                    <a href={l.href} target="_blank" rel="noreferrer noopener" className="link-underline text-[14px] text-fg-secondary hover:text-fg">
                      {l.label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link href={l.href} className="link-underline text-[14px] text-fg-secondary hover:text-fg">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-site">
        <LegalFooter className="px-0 sm:px-0" />
      </div>
    </footer>
  );
}
