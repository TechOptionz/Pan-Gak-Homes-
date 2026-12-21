import type { CSSProperties } from "react";

/** Join class names, skipping empty values. */
export const cx = (...parts: Array<string | false | null | undefined>): string =>
  parts.filter(Boolean).join(" ");

/**
 * Place an element on the desktop 12-column grid.
 * Use with className="gc": <div className="gc" style={col(1, 8)}>
 * Below the breakpoint the grid is a single column and this has no effect.
 */
export const col = (start: number, span: number): CSSProperties =>
  ({ "--gc": `${start} / span ${span}` }) as CSSProperties;

/** Two-digit counter text: 3 -> "03". */
export const pad2 = (n: number): string => String(n).padStart(2, "0");

/** The breakpoint between the phone and desktop compositions. */
export const DESKTOP_QUERY = "(min-width: 900px)";
