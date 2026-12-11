/**
 * Pure helpers for the motion primitives (unit-tested in tests/unit/motion.test.ts).
 */

export interface TextToken {
  /** The word, without the emphasis markers. */
  text: string;
  /** Wrapped in *asterisks* in the source: rendered as the serif-italic accent. */
  em: boolean;
  /** Punctuation that follows an emphasised word but is not itself emphasised ("*discipline*." -> "."). */
  suffix?: string;
}

/**
 * Split a headline into words, honouring *emphasis* spans (which may cover several words).
 * "The AI that trades with *discipline*." -> [..., { text: "discipline", em: true, suffix: "." }]:
 * punctuation right after a closing marker stays attached to the word (no line break before it) but upright.
 */
export function parseEmphasis(source: string): TextToken[] {
  const out: TextToken[] = [];
  const parts = source.split("*");
  parts.forEach((part, i) => {
    const em = i % 2 === 1;
    const words = part.split(/\s+/).filter(Boolean);
    words.forEach((w, j) => {
      // Punctuation directly after a closing marker ("*discipline*.") glues to the previous word.
      const glue = !em && j === 0 && !/^\s/.test(part) && out.length > 0 && /^[.,;:!?)]/.test(w);
      if (glue) {
        const last = out[out.length - 1]!;
        if (last.em) last.suffix = (last.suffix ?? "") + w;
        else last.text += w;
        return;
      }
      out.push({ text: w, em });
    });
  });
  return out;
}

/** Plain text (markers removed) for screen readers and metadata. */
export function plainText(source: string): string {
  return parseEmphasis(source)
    .map((t) => t.text + (t.suffix ?? ""))
    .join(" ");
}

/** Characters of a word, for per-character reveals (keeps surrogate pairs intact). */
export function splitChars(word: string): string[] {
  return Array.from(word);
}

/** easeOutExpo, clamped to [0, 1]. */
export function easeOutExpo(t: number): number {
  if (!Number.isFinite(t) || t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - 2 ** (-10 * t);
}

/** Value shown by a count-up at progress t (0..1), rounded to `decimals`. Ends exactly on target. */
export function countAt(t: number, target: number, decimals = 0, from = 0): number {
  if (t >= 1) return target;
  const v = from + (target - from) * easeOutExpo(t);
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

/** Index of the next word in a rotating headline. */
export function nextIndex(i: number, length: number): number {
  if (length <= 0) return 0;
  return (i + 1) % length;
}
