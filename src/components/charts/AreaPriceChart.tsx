"use client";
import {
  AreaSeries,
  ColorType,
  CrosshairMode,
  LineStyle,
  createChart,
  type IChartApi,
  type ISeriesApi,
  type MouseEventParams,
  type Time,
  type UTCTimestamp,
} from "lightweight-charts";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { cn } from "@/components/ui/cn";
import { DEFAULT_TZ, tzLabel } from "@/lib/format";
import { useMounted } from "@/lib/hooks/useNow";
import { useSettings } from "@/lib/store/settings";
import { tickFormatter, tzFormatter } from "./PriceChart";
import { useChartTheme } from "./useChartTheme";

export interface AreaPoint {
  time: number;
  value: number;
}

export interface AreaChartHandle {
  update: (p: AreaPoint) => void;
}

/**
 * Minimal area chart (lightweight-charts) with a violet gradient fill, crosshair and
 * zone-aware time axis. Re-themes with light/dark through useChartTheme.
 * Size comes from the wrapper's CSS (height classes) — the chart auto-sizes.
 */
export const AreaPriceChart = forwardRef<
  AreaChartHandle,
  {
    points: AreaPoint[];
    decimals?: number;
    ariaLabel: string;
    intraday?: boolean;
    className?: string;
    onHover?: (p: AreaPoint | null) => void;
  }
>(function AreaPriceChart({ points, decimals = 2, ariaLabel, intraday = true, className, onHover }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const series = useRef<ISeriesApi<"Area"> | null>(null);
  const chart = useRef<IChartApi | null>(null);
  const lastTime = useRef<number>(0);
  const hoverRef = useRef(onHover);
  hoverRef.current = onHover;
  const palette = useChartTheme();
  const mounted = useMounted();
  const storedTz = useSettings((s) => s.tz);
  const tz = mounted ? storedTz : DEFAULT_TZ;

  useImperativeHandle(ref, () => ({
    update: (p: AreaPoint) => {
      if (!series.current || p.time < lastTime.current || !Number.isFinite(p.value)) return;
      series.current.update({ time: p.time as UTCTimestamp, value: p.value });
      lastTime.current = p.time;
    },
  }), []);

  useEffect(() => {
    if (!host.current || !palette) return;
    const c = createChart(host.current, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: "transparent" },
        textColor: palette.muted,
        fontFamily: palette.fontMono,
        fontSize: 11,
        attributionLogo: true,
      },
      grid: { vertLines: { visible: false }, horzLines: { color: palette.grid, style: LineStyle.Solid } },
      rightPriceScale: { borderVisible: false, scaleMargins: { top: 0.18, bottom: 0.08 } },
      timeScale: {
        borderVisible: false,
        timeVisible: intraday,
        secondsVisible: false,
        fixLeftEdge: true,
        fixRightEdge: true,
        tickMarkFormatter: tickFormatter(tz),
      },
      handleScroll: false,
      handleScale: false,
      localization: {
        timeFormatter: (t: Time) =>
          intraday
            ? `${tzFormatter(tz, { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })(t)} ${tzLabel(tz)}`
            : tzFormatter(tz, { day: "2-digit", month: "short", year: "numeric" })(t),
        priceFormatter: (p: number) => p.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
      },
      crosshair: {
        mode: CrosshairMode.Magnet,
        vertLine: { color: palette.crosshair, width: 1, style: LineStyle.Dashed, labelBackgroundColor: palette.ink },
        horzLine: { color: palette.crosshair, width: 1, style: LineStyle.Dashed, labelBackgroundColor: palette.ink },
      },
    });
    chart.current = c;
    const s = c.addSeries(AreaSeries, {
      lineColor: palette.violetLine,
      topColor: palette.violetFill,
      bottomColor: palette.violetFade,
      lineWidth: 2,
      priceLineVisible: true,
      priceLineColor: palette.violetLine,
      priceLineStyle: LineStyle.Dotted,
      lastValueVisible: true,
      crosshairMarkerRadius: 4,
      crosshairMarkerBorderColor: palette.violetLine,
      crosshairMarkerBackgroundColor: palette.inverse,
      priceFormat: { type: "price", precision: decimals, minMove: 1 / 10 ** decimals },
    });
    s.setData(points.map((p) => ({ time: p.time as UTCTimestamp, value: p.value })));
    lastTime.current = points.length ? points[points.length - 1]!.time : 0;
    series.current = s;
    c.timeScale().fitContent();
    const onMove = (param: MouseEventParams) => {
      const d = param.time !== undefined ? param.seriesData.get(s) : undefined;
      if (!d || !("value" in d)) hoverRef.current?.(null);
      else hoverRef.current?.({ time: param.time as number, value: (d as { value: number }).value });
    };
    c.subscribeCrosshairMove(onMove);
    return () => {
      c.unsubscribeCrosshairMove(onMove);
      c.remove();
      chart.current = null;
      series.current = null;
    };
  }, [points, palette, decimals, tz, intraday]);

  return (
    <div role="img" aria-label={ariaLabel} className={cn("relative w-full", className)}>
      <div ref={host} className="absolute inset-0" />
    </div>
  );
});
