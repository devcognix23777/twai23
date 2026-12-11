"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AreaPriceChart, type AreaChartHandle, type AreaPoint } from "@/components/charts/AreaPriceChart";
import { tzFormatter } from "@/components/charts/PriceChart";
import { Button } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { ChangeCell, PriceCell } from "@/components/ui/PriceCell";
import { Skeleton } from "@/components/ui/Skeleton";
import { StatusDot, type DotState } from "@/components/ui/StatusDot";
import { Tabs } from "@/components/ui/Tabs";
import { AsOf } from "@/components/common/AsOf";
import { fetchKlines, type KlineMsg } from "@/lib/data/binance";
import { getBinanceFeed } from "@/lib/data/binance-feed";
import { LIVE_LABEL, deriveLiveState, fractionChange, type LiveState } from "@/lib/data/feed-status";
import { fetchFxSeries } from "@/lib/data/frankfurter";
import { DEFAULT_TZ, formatPrice, tzLabel } from "@/lib/format";
import { useMounted, useNow } from "@/lib/hooks/useNow";
import type { Interval } from "@/lib/market/types";
import { useHealth } from "@/lib/store/health";
import { changePct, useMarket } from "@/lib/store/market";
import { useSettings } from "@/lib/store/settings";

type AssetId = "BTCUSDT" | "ETHUSDT" | "SOLUSDT" | "EURUSD";
type RangeId = "1D" | "1W" | "1M";

const ASSETS: { id: AssetId; tab: string; name: string; pair: string; kind: "crypto" | "fx" }[] = [
  { id: "BTCUSDT", tab: "BTC", name: "Bitcoin", pair: "BTC / USDT", kind: "crypto" },
  { id: "ETHUSDT", tab: "ETH", name: "Ethereum", pair: "ETH / USDT", kind: "crypto" },
  { id: "SOLUSDT", tab: "SOL", name: "Solana", pair: "SOL / USDT", kind: "crypto" },
  { id: "EURUSD", tab: "EUR/USD", name: "Euro", pair: "EUR / USD", kind: "fx" },
];

const RANGES: Record<RangeId, { interval: Interval; limit: number; label: string }> = {
  "1D": { interval: "5m", limit: 288, label: "24 hours · 5-minute bars" },
  "1W": { interval: "1h", limit: 168, label: "7 days · hourly bars" },
  "1M": { interval: "4h", limit: 180, label: "30 days · 4-hour bars" },
};

const DOT: Record<LiveState, DotState> = { live: "connected", connecting: "connecting", stale: "degraded", error: "error" };

type Load = { state: "loading" } | { state: "error"; message: string } | { state: "ready"; points: AreaPoint[]; fetchedAt: number };

/**
 * Hero chart: real Binance spot candles (BTC / ETH / SOL) updated by the live kline
 * stream, or ECB EUR/USD daily fixings. Status follows the honesty rules: "Live" only
 * while this symbol's messages are fresh; otherwise connecting / stale / unreachable.
 */
export function LiveChartCard() {
  const [asset, setAsset] = useState<AssetId>("BTCUSDT");
  const [range, setRange] = useState<RangeId>("1D");
  const [load, setLoad] = useState<Load>({ state: "loading" });
  const [reload, setReload] = useState(0);
  const [hover, setHover] = useState<AreaPoint | null>(null);
  const chart = useRef<AreaChartHandle>(null);
  const meta = ASSETS.find((a) => a.id === asset)!;
  const isFx = meta.kind === "fx";
  const cfg = RANGES[range];

  const ticker = useMarket((s) => (isFx ? undefined : s.tickers[asset]));
  const decimals = useMarket((s) => (isFx ? 4 : s.meta[asset]?.priceDecimals ?? 2));
  const ws = useHealth((s) => s.connections["binance-ws"]!);
  const now = useNow(1000);
  const mounted = useMounted();
  const storedTz = useSettings((s) => s.tz);
  const tz = mounted ? storedTz : DEFAULT_TZ;

  // History
  useEffect(() => {
    const ctrl = new AbortController();
    setLoad({ state: "loading" });
    setHover(null);
    (async () => {
      try {
        let points: AreaPoint[];
        if (isFx) {
          const rows = await fetchFxSeries("EUR", "USD", 365, ctrl.signal);
          points = rows.map((r) => ({ time: Math.floor(Date.parse(`${r.date}T00:00:00Z`) / 1000), value: r.value }));
        } else {
          const candles = await fetchKlines(asset, cfg.interval, { limit: cfg.limit, signal: ctrl.signal });
          points = candles.map((c) => ({ time: c.time, value: c.close }));
        }
        if (!points.length) throw new Error("The source returned no data.");
        setLoad({ state: "ready", points, fetchedAt: Date.now() });
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setLoad({ state: "error", message: (e as Error).message || "Source unreachable" });
      }
    })();
    return () => ctrl.abort();
  }, [asset, isFx, cfg.interval, cfg.limit, reload]);

  // Live candle updates (crypto only)
  useEffect(() => {
    if (isFx || load.state !== "ready") return;
    return getBinanceFeed().subscribe(`${asset.toLowerCase()}@kline_${cfg.interval}`, (d) => {
      const k = (d as KlineMsg).k;
      if (k) chart.current?.update({ time: Math.floor(k.t / 1000), value: Number(k.c) });
    });
  }, [asset, isFx, cfg.interval, load.state]);

  const onHover = useCallback((p: AreaPoint | null) => setHover(p), []);

  const points = load.state === "ready" ? load.points : null;
  const live: LiveState = deriveLiveState({ wsStatus: ws.status, lastAt: ticker?.receivedAt, now });
  const fxLast = isFx && points ? points[points.length - 1]! : null;
  const fxPrev = isFx && points && points.length > 1 ? points[points.length - 2]! : null;
  const rangeChange = useMemo(() => (points ? fractionChange(points[0]!.value, points[points.length - 1]!.value) : null), [points]);

  const price = isFx ? fxLast?.value ?? null : ticker?.price ?? null;
  const change = isFx ? fractionChange(fxPrev?.value, fxLast?.value) : changePct(ticker);
  const hoverLabel = hover
    ? isFx
      ? tzFormatter("UTC", { day: "2-digit", month: "short", year: "numeric" })(hover.time as never)
      : `${tzFormatter(tz, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })(hover.time as never)} ${tzLabel(tz)}`
    : null;

  return (
    <section aria-labelledby="live-chart-title" className="relative overflow-hidden rounded-2xl border border-line bg-surface-1/80 shadow-lg backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <Tabs
          idBase="hero-asset"
          label="Market"
          size="sm"
          controlsPanels={false}
          value={asset}
          onChange={(id) => setAsset(id as AssetId)}
          items={ASSETS.map((a) => ({ id: a.id, label: a.tab }))}
        />
        {isFx ? (
          <span className="eyebrow">1 year · daily fixings</span>
        ) : (
          <Tabs
            idBase="hero-range"
            label="Range"
            size="sm"
            controlsPanels={false}
            value={range}
            onChange={(id) => setRange(id as RangeId)}
            items={(Object.keys(RANGES) as RangeId[]).map((r) => ({ id: r, label: r }))}
          />
        )}
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 px-4 pt-5 sm:px-6">
        <div className="min-w-0">
          <h2 id="live-chart-title" className="flex items-baseline gap-2 text-[15px] font-medium tracking-tight">
            {meta.name}
            <span className="num text-[12px] font-normal text-fg-muted">{meta.pair}</span>
          </h2>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            {hover ? (
              <span className="num text-[28px] font-medium leading-none tracking-tight text-fg sm:text-[34px]">{formatPrice(hover.value, decimals)}</span>
            ) : price !== null ? (
              <PriceCell value={price} decimals={decimals} showArrow={false} colorize={false} className="px-0 text-[28px] leading-none tracking-tight sm:text-[34px]" />
            ) : (
              <Skeleton className="h-8 w-40 sm:h-9" label="Waiting for the first real price" />
            )}
            {!hover ? (
              <span className="flex items-baseline gap-1.5">
                <ChangeCell value={change} />
                <span className="text-[11px] text-fg-muted">{isFx ? "vs prior fixing" : "24h"}</span>
              </span>
            ) : (
              <span className="num text-[12px] text-fg-muted">{hoverLabel}</span>
            )}
          </div>
        </div>
        <div className="flex flex-col items-start gap-1 sm:items-end">
          {isFx ? (
            <>
              <StatusDot state="idle" label="ECB reference · not tradable" />
              <span className="num text-[11px] text-fg-muted">
                {fxLast ? `fixing of ${tzFormatter("UTC", { day: "2-digit", month: "short", year: "numeric" })(fxLast.time as never)}` : "fixing —"}
              </span>
            </>
          ) : (
            <>
              <StatusDot state={DOT[live]} label={LIVE_LABEL[live]} />
              <AsOf ts={ticker?.receivedAt} />
            </>
          )}
        </div>
      </div>

      <div className="relative mt-2 h-[260px] sm:h-[320px] lg:h-[340px]">
        {load.state === "ready" ? (
          <AreaPriceChart
            ref={chart}
            points={load.points}
            decimals={decimals}
            intraday={!isFx}
            onHover={onHover}
            className="h-full"
            ariaLabel={`${meta.name} ${meta.pair} price, ${isFx ? "ECB daily reference rate over one year" : RANGES[range].label}`}
          />
        ) : load.state === "loading" ? (
          <div className="flex h-full flex-col justify-end gap-3 px-5 pb-8">
            <Skeleton className="h-full w-full rounded-lg opacity-60" label={`Loading ${meta.name} history`} />
          </div>
        ) : (
          <div role="alert" className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-[15px] font-medium text-fg">{isFx ? "ECB rates are unreachable right now" : "Binance is unreachable right now"}</p>
            <p className="max-w-sm text-[13px] text-fg-secondary">
              {load.message}. No placeholder data is shown — we&apos;ll only draw real prices.
            </p>
            <Button size="sm" variant="outline" icon="refresh" onClick={() => setReload((n) => n + 1)}>
              Retry
            </Button>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-3 text-[12px] text-fg-muted sm:px-6">
        <span>{isFx ? "Source: European Central Bank via Frankfurter" : `Source: Binance spot · ${RANGES[range].label}`}</span>
        <span className={cn("num", rangeChange === null && "invisible")}>
          {isFx ? "1Y" : range} <ChangeCell value={rangeChange} className="text-[12px]" />
        </span>
      </div>
    </section>
  );
}
