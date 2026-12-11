import { describe, expect, it } from "vitest";
import { MOBILE_PRIMARY, NAV, isActive } from "@/components/shell/nav";

describe("app navigation", () => {
  it("points the Command Centre at /terminal, never at the public home page", () => {
    expect(NAV.find((n) => n.label === "Command Centre")?.href).toBe("/terminal");
    expect(NAV.some((n) => n.href === "/")).toBe(false);
    expect(MOBILE_PRIMARY).not.toContain("/");
    for (const h of MOBILE_PRIMARY) expect(NAV.some((n) => n.href === h)).toBe(true);
  });
  it("matches nested routes", () => {
    expect(isActive("/markets/crypto-BTCUSDT", "/markets")).toBe(true);
    expect(isActive("/terminal", "/terminal")).toBe(true);
    expect(isActive("/", "/terminal")).toBe(false);
    expect(isActive("/marketsx", "/markets")).toBe(false);
  });
});
