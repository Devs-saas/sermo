import { useEffect, useState } from "react"
import clsx from "clsx"
import type { ColorState } from "../../core/types"
import { letterColors } from "../colors"

type Props = {
  letter: string
  colorStateProp?: ColorState
  active?: boolean
  invalid?: boolean
  className?: string
  initialState?: ColorState
  canChangeColor?: boolean
  updateKeyboardColors?: (key: string, color: ColorState) => void
}

export function LetterBox({ colorStateProp="neutral", letter, active, className, updateKeyboardColors, initialState = "neutral", canChangeColor = false, invalid = false}: Props) {
  const [colorState, setColorState] = useState<ColorState>(initialState);
  const colorStateOrder: ColorState[] = ["neutral", "right", "wrong-placed", "wrong"];

  const handleColorState = () => {
    if (!canChangeColor) return;
    const currentIndex = colorStateOrder.indexOf(colorState);
    const nextIndex = (currentIndex + 1) % colorStateOrder.length;

    setColorState(colorStateOrder[nextIndex]);
    updateKeyboardColors?.(letter, colorStateOrder[nextIndex]);
  }

  useEffect(() => {
    console.log("colorStateProp changed", colorStateProp);
    setColorState(colorStateProp);
  }, [colorStateProp])

  return (
    <div
      data-testid="letter"
      className={clsx(
        `
        aspect-square flex-1 flex text-(--brand-ink) items-center justify-center font-bold text-2xl ${letterColors[colorState]}
        uppercase ${active ? "border-black border-4" : ""} select-none
        ${invalid ? "ring-2 ring-[#ff0000a9]" : ""}
      `, className
      )}
      onClick={handleColorState}
    >
      {letter}
    </div>
  )
}