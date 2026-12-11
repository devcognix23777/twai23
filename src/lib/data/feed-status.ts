/**
 * Honest status for a single live price, per the README honesty rules:
 * "live" only when the socket is delivering and this symbol's last message is fresh.
 */
export type LiveState = "live" | "connecting" | "stale" | "error";

export const LIVE_FRESH_MS = 10_000;

export function deriveLiveState(input: {
  wsStatus: string;
  /** Local receive time of this symbol's last real message (ms), if any. */
  lastAt: number | null | undefined;
  now: number | null;
  freshMs?: number;
}): LiveState {
  const fresh = input.freshMs ?? LIVE_FRESH_MS;
  const age = input.now !== null && input.lastAt ? input.now - input.lastAt : null;
  if (age !== null && age <= fresh && (input.wsStatus === "connected" || input.wsStatus === "degraded")) return "live";
  if (input.wsStatus === "error" || input.wsStatus === "disconnected") return age === null ? "error" : "stale";
  if (age !== null) return "stale";
  return "connecting";
}

export const LIVE_LABEL: Record<LiveState, string> = {
  live: "Live",
  connecting: "Connecting",
  stale: "Stale",
  error: "Feed unreachable",
};

/** Percentage change between two prices as a fraction (0.0123 = +1.23%), null when undefined. */
export function fractionChange(from: number | null | undefined, to: number | null | undefined): number | null {
  if (from === null || from === undefined || to === null || to === undefined) return null;
  if (!Number.isFinite(from) || !Number.isFinite(to) || from === 0) return null;
  return to / from - 1;
}
