import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import type { GameStatus, PersistedGame } from "../core/types"
import { getDateKey, loadGame, loadStatistics, saveGame, saveGameStatistics } from "./storage"

function finishedGame(status: GameStatus, nAttempts: number): PersistedGame {
  const attempt = {
    guess: "TERMO",
    feedback: { correctPosition: 0, correctLetterWrongPosition: 0, incorrect: 5 },
  }
  return { date: "", secret: "BANCO", status, attempts: Array(nAttempts).fill(attempt) }
}

describe("storage", () => {
  beforeEach(() => {
    const items = new Map<string, string>()
    vi.stubGlobal("localStorage", {
      getItem: (key: string) => items.get(key) ?? null,
      setItem: (key: string, value: string) => items.set(key, value),
    })
  })

  afterEach(() => vi.unstubAllGlobals())

  it("builds the game key from the local date, zero padded", () => {
    expect(getDateKey(new Date(2026, 2, 5, 23, 59))).toBe("game-2026-03-05")
  })

  it("returns null when nothing was saved", () => {
    expect(loadGame("game-2026-03-05")).toBeNull()
    expect(loadStatistics()).toBeNull()
  })

  it("loads the same game that was saved", () => {
    const game = finishedGame("won", 3)
    saveGame("game-2026-03-05", game)
    expect(loadGame("game-2026-03-05")).toEqual(game)
  })

  it("starts the statistics with the first win", () => {
    saveGameStatistics(finishedGame("won", 1))
    expect(loadStatistics()).toEqual({
      nGamesPlayed: 1,
      nGamesWon: 1,
      playedGameAttempts: [1, 0, 0, 0, 0, 0, 0, 0, 0],
      actualVictorySequence: 1,
      bestVictorySequence: 1,
    })
  })

  it("does not count a first loss as a winning streak", () => {
    saveGameStatistics(finishedGame("lost", 8))
    expect(loadStatistics()).toEqual({
      nGamesPlayed: 1,
      nGamesWon: 0,
      playedGameAttempts: [0, 0, 0, 0, 0, 0, 0, 0, 1],
      actualVictorySequence: 0,
      bestVictorySequence: 0,
    })
  })

  it("counts wins by number of attempts and losses in the last slot", () => {
    saveGameStatistics(finishedGame("won", 3))
    saveGameStatistics(finishedGame("won", 8))
    saveGameStatistics(finishedGame("lost", 8))
    expect(loadStatistics()?.playedGameAttempts).toEqual([0, 0, 1, 0, 0, 0, 0, 1, 1])
  })

  it("resets the current streak on a loss and keeps the best one", () => {
    saveGameStatistics(finishedGame("won", 3))
    saveGameStatistics(finishedGame("won", 4))
    saveGameStatistics(finishedGame("lost", 8))
    saveGameStatistics(finishedGame("won", 2))
    expect(loadStatistics()).toMatchObject({
      nGamesPlayed: 4,
      nGamesWon: 3,
      actualVictorySequence: 1,
      bestVictorySequence: 2,
    })
  })

  it("accepts old statistics saved without the attempts histogram", () => {
    localStorage.setItem("stats", JSON.stringify({
      nGamesPlayed: 2, nGamesWon: 2, actualVictorySequence: 2, bestVictorySequence: 2,
    }))
    saveGameStatistics(finishedGame("won", 1))
    expect(loadStatistics()?.playedGameAttempts).toEqual([1, 0, 0, 0, 0, 0, 0, 0, 0])
  })
})
