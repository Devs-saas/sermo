import { describe, expect, it } from "vitest"
import { formatShareText } from "./shareText"

const stats = {
  nGamesPlayed: 3,
  nGamesWon: 2,
  playedGameAttempts: [0, 1, 1, 0, 0, 0, 0, 0, 1],
  actualVictorySequence: 2,
  bestVictorySequence: 2,
}
const base = { nAttempts: 2, maxAttempts: 8, stats, origin: "https://example.com" }

describe("formatShareText", () => {
  it("formats a win", () => {
    expect(formatShareText({ ...base, isWinner: true })).toBe(
      "📍 O SERMO de hoje ta feito!!!\n\n🟢 Vitória em 2/8\n\n" +
      "📊 67% de vitórias\n🔥 Sequência atual: 2\n🏆 Melhor sequência: 2\n\n" +
      "Jogue também: https://example.com"
    )
  })

  it("does not reveal the number of attempts on a loss", () => {
    const text = formatShareText({ ...base, isWinner: false })
    expect(text).toContain("🔴 Não foi dessa vez")
    expect(text).not.toContain("/8")
  })
})
