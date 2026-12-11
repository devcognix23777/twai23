"use client";
import { useEffect, useState } from "react";
import { cn } from "@/components/ui/cn";
import { Icon } from "@/components/ui/Icon";
import { CRYPTO_UNIVERSE, fetch24h } from "@/lib/data/binance";
import { formatPercent, formatPrice } from "@/lib/format";
import { changePct, useMarket, type LiveTicker } from "@/lib/store/market";

function Item({ t, decimals }: { t: LiveTicker; decimals: number }) {
  const ch = changePct(t);
  const up = (ch ?? 0) > 0;
  const down = (ch ?? 0) < 0;
  return (
    <li className="flex shrink-0 items-baseline gap-3 px-6 sm:px-8">
      <span className="text-[13px] font-medium tracking-tight text-fg">{t.symbol.replace(/USDT$/, "")}</span>
      <span className="num text-[13px] text-fg-secondary">{formatPrice(t.price, decimals)}</span>
      <span className={cn("num inline-flex items-center gap-0.5 text-[12px]", up && "text-bull", down && "text-bear", !up && !down && "text-fg-muted")}>
        {up || down ? <Icon name={up ? "arrowUp" : "arrowDown"} size={10} strokeWidth={2.25} /> : null}
        {formatPercent(ch)}
        <span className="sr-only">{up ? " gain" : down ? " loss" : ""} over 24 hours</span>
      </span>
    </li>
  );
}

/**
 * Infinite strip of real Binance 24h tickers. CSS transform animation (compositor only);
 * pauses on hover/focus; with reduced motion it becomes a static, scrollable row.
 * Seeded once from Binance's REST 24h snapshot, then each symbol switches to its live
 * stream as messages arrive. Symbols with no real price yet are simply not shown.
 */
export function TickerMarquee() {
  const live = useMarket((s) => s.tickers);
  const meta = useMarket((s) => s.meta);
  const [seed, setSeed] = useState<Record<string, LiveTicker>>({});

  useEffect(() => {
    const ctrl = new AbortController();
    fetch24h(CRYPTO_UNIVERSE, ctrl.signal)
      .then((rows) => {
        const out: Record<string, LiveTicker> = {};
        for (const r of rows)
          out[r.symbol] = {
            symbol: r.symbol,
            price: r.lastPrice,
            open24h: r.openPrice,
            high24h: r.highPrice,
            low24h: r.lowPrice,
            volume24h: r.volume,
            quoteVolume24h: r.quoteVolume,
            eventTime: r.closeTime,
            receivedAt: Date.now(),
          };
        setSeed(out);
      })
      .catch(() => {
        /* the live stream still fills the strip */
      });
    return () => ctrl.abort();
  }, []);

  const tickers = { ...seed, ...live };
  const rows = CRYPTO_UNIVERSE.map((s) => tickers[s]).filter((t): t is LiveTicker => !!t);
  const dec = (s: string) => meta[s]?.priceDecimals ?? (tickers[s] && tickers[s]!.price < 1 ? 4 : 2);

  return (
    <section aria-label="Live crypto prices from Binance" className="relative border-y border-line bg-surface-1/50">
      {rows.length === 0 ? (
        <div className="flex h-14 items-center justify-center gap-3" role="status">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-info" aria-hidden />
          <span className="eyebrow">Connecting to Binance…</span>
        </div>
      ) : (
        <div className="fade-mask-x group flex h-14 items-center overflow-hidden motion-reduce:overflow-x-auto">
          <div
            className="flex w-max animate-marquee items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none"
            style={{ ["--marquee-duration" as string]: `${Math.max(30, rows.length * 5)}s` }}
          >
            <ul className="flex items-center">
              {rows.map((t) => (
                <Item key={t.symbol} t={t} decimals={dec(t.symbol)} />
              ))}
            </ul>
            {/* Duplicate run for a seamless loop; hidden from assistive tech and from reduced-motion users. */}
            <ul className="flex items-center motion-reduce:hidden" aria-hidden>
              {rows.map((t) => (
                <Item key={t.symbol} t={t} decimals={dec(t.symbol)} />
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
