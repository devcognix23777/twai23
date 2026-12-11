import { describe, expect, it } from "vitest";
import { countAt, easeOutExpo, nextIndex, parseEmphasis, plainText, splitChars } from "@/lib/motion/text";

describe("parseEmphasis", () => {
  it("splits words and marks *emphasis*", () => {
    expect(parseEmphasis("The AI that trades with *discipline*.")).toEqual([
      { text: "The", em: false },
      { text: "AI", em: false },
      { text: "that", em: false },
      { text: "trades", em: false },
      { text: "with", em: false },
      { text: "discipline", em: true, suffix: "." },
    ]);
  });
  it("supports multi-word emphasis with punctuation inside", () => {
    const t = parseEmphasis("Trade the plan, *not the mood.*");
    expect(t.filter((x) => x.em).map((x) => x.text)).toEqual(["not", "the", "mood."]);
    expect(t[2]).toEqual({ text: "plan,", em: false });
  });
  it("glues punctuation after a non-emphasised word", () => {
    expect(parseEmphasis("One core. *Eight* agents.").map((x) => x.text)).toEqual(["One", "core.", "Eight", "agents."]);
  });
  it("handles text without markers and collapses whitespace", () => {
    expect(parseEmphasis("  a   b ")).toEqual([
      { text: "a", em: false },
      { text: "b", em: false },
    ]);
    expect(parseEmphasis("")).toEqual([]);
  });
  it("plainText strips markers but keeps punctuation", () => {
    expect(plainText("Research. Paper. *Live.*")).toBe("Research. Paper. Live.");
    expect(plainText("The AI that trades with *discipline*.")).toBe("The AI that trades with discipline.");
  });
});

describe("splitChars", () => {
  it("keeps surrogate pairs intact", () => {
    expect(splitChars("a€😀")).toEqual(["a", "€", "😀"]);
  });
});

describe("easeOutExpo / countAt", () => {
  it("is clamped and monotonic", () => {
    expect(easeOutExpo(-1)).toBe(0);
    expect(easeOutExpo(0)).toBe(0);
    expect(easeOutExpo(1)).toBe(1);
    expect(easeOutExpo(2)).toBe(1);
    expect(easeOutExpo(Number.NaN)).toBe(0);
    let prev = 0;
    for (let t = 0; t <= 1; t += 0.05) {
      const v = easeOutExpo(t);
      expect(v).toBeGreaterThanOrEqual(prev);
      prev = v;
    }
  });
  it("ends exactly on the target and rounds to decimals", () => {
    expect(countAt(1, 12)).toBe(12);
    expect(countAt(1.5, 12)).toBe(12);
    expect(countAt(0, 12)).toBe(0);
    expect(Number.isInteger(countAt(0.37, 12))).toBe(true);
    expect(countAt(0.5, 1, 2)).toBeCloseTo(0.97, 2);
    expect(countAt(0, 10, 0, 5)).toBe(5);
  });
});

describe("nextIndex", () => {
  it("wraps around", () => {
    expect(nextIndex(0, 3)).toBe(1);
    expect(nextIndex(2, 3)).toBe(0);
    expect(nextIndex(5, 0)).toBe(0);
  });
});
