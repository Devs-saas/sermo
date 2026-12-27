import type { ColorState } from "../core/types"

// Classes por estado. Os valores das cores ficam em :root, no index.css.

export const letterColors: Record<ColorState, string> = {
  "neutral"     : "bg-(--brand-cream)",
  "right"       : "bg-(--brand-selected-green)",
  "wrong-placed": "bg-(--brand-selected-yellow)",
  "wrong"       : "bg-(--brand-selected-red)",
}

export const keyColors: Record<ColorState, string> = {
  "neutral"     : "bg-(--brand-dark) text-(--brand-cream)",
  "right"       : "bg-(--brand-selected-green) text-(--brand-dark)",
  "wrong-placed": "bg-(--brand-selected-yellow) text-(--brand-dark)",
  "wrong"       : "bg-(--brand-selected-red) text-(--brand-dark)",
}

export const counterColors = {
  green : "bg-(--brand-green)",
  yellow: "bg-(--brand-counter-yellow)",
  red   : "bg-(--brand-red)",
}
