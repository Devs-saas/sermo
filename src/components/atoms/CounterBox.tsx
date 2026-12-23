import { counterColors } from "../colors"

type Props = {
  color: keyof typeof counterColors
  value: number
}

export function CounterBox({ color, value }: Props) {
  return (
    <div data-testid={`counter-${color}`} className={`w-[33.333%] lg:w-19 lg:h-12 text-xl py-1 border flex ${counterColors[color]} text-(--brand-ink) items-center justify-center font-bold`}>
        {value}
    </div>
  )
}
