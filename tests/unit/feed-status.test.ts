import { describe, expect, it } from "vitest";
import { LIVE_FRESH_MS, deriveLiveState, fractionChange } from "@/lib/data/feed-status";

const now = 1_800_000_000_000;

describe("deriveLiveState (honesty rules)", () => {
  it("is live only with a connected socket and a fresh message for this symbol", () => {
    expect(deriveLiveState({ wsStatus: "connected", lastAt: now - 500, now })).toBe("live");
    expect(deriveLiveState({ wsStatus: "connected", lastAt: now - LIVE_FRESH_MS, now })).toBe("live");
    expect(deriveLiveState({ wsStatus: "connected", lastAt: now - LIVE_FRESH_MS - 1, now })).toBe("stale");
  });
  it("is connecting before the first message", () => {
    expect(deriveLiveState({ wsStatus: "connecting", lastAt: null, now })).toBe("connecting");
    expect(deriveLiveState({ wsStatus: "connected", lastAt: undefined, now })).toBe("connecting");
    expect(deriveLiveState({ wsStatus: "idle", lastAt: null, now: null })).toBe("connecting");
  });
  it("never claims live while the socket is down", () => {
    expect(deriveLiveState({ wsStatus: "disconnected", lastAt: now - 200, now })).toBe("stale");
    expect(deriveLiveState({ wsStatus: "error", lastAt: null, now })).toBe("error");
    expect(deriveLiveState({ wsStatus: "connecting", lastAt: now - 200, now })).toBe("stale");
  });
});

describe("fractionChange", () => {
  it("computes the change as a fraction", () => {
    expect(fractionChange(100, 101)).toBeCloseTo(0.01, 10);
    expect(fractionChange(200, 150)).toBeCloseTo(-0.25, 10);
  });
  it("returns null when undefined", () => {
    expect(fractionChange(0, 1)).toBeNull();
    expect(fractionChange(null, 1)).toBeNull();
    expect(fractionChange(1, undefined)).toBeNull();
    expect(fractionChange(Number.NaN, 1)).toBeNull();
  });
});
