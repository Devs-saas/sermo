import type { PlayerStatistics } from "../core/types"

type ShareTextOptions = {
  isWinner: boolean
  nAttempts: number
  maxAttempts: number
  stats: PlayerStatistics
  origin: string
}

export function formatShareText({ isWinner, nAttempts, maxAttempts, stats, origin }: ShareTextOptions): string {
  const winRate = stats.nGamesPlayed > 0
    ? Math.round((stats.nGamesWon / stats.nGamesPlayed) * 100)
    : 0

  const resultLine = isWinner
    ? `\u{1F7E2} Vitória em ${nAttempts}/${maxAttempts}`
    : `\u{1F534} Não foi dessa vez`

  return [
    `\u{1F4CD} O SERMO de hoje ta feito!!!`,
    "",
    resultLine,
    "",
    `\u{1F4CA} ${winRate}% de vitórias`,
    `\u{1F525} Sequência atual: ${stats.actualVictorySequence}`,
    `\u{1F3C6} Melhor sequência: ${stats.bestVictorySequence}`,
    "",
    `Jogue também: ${origin}`,
  ].join("\n")
}
