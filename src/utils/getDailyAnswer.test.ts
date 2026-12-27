import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { Dictionary } from "../core/dictionary"
import { getDailyAnswer } from "./getDailyAnswer"

const answers = new Set(["AAAAA", "BBBBB", "CCCCC"])

describe("getDailyAnswer", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  const answerOn = (date: Date, words = answers) => {
    vi.setSystemTime(date)
    return getDailyAnswer(words)
  }

  it("starts at the first answer on 2024-01-01 and wraps around the list", () => {
    expect(answerOn(new Date(2024, 0, 1, 12))).toBe("AAAAA")
    expect(answerOn(new Date(2024, 0, 2, 12))).toBe("BBBBB")
    expect(answerOn(new Date(2024, 0, 4, 12))).toBe("AAAAA")
  })

  it("keeps the same answer from the first to the last minute of the day", () => {
    expect(answerOn(new Date(2024, 0, 2, 0, 0))).toBe("BBBBB")
    expect(answerOn(new Date(2024, 0, 2, 23, 59))).toBe("BBBBB")
  })

  // Falha se a ordem ou o tamanho de secrets.json mudar: isso troca a palavra de cada dia.
  it("keeps the published calendar", () => {
    const secrets = new Dictionary().getAnswersSet()
    expect(answerOn(new Date(2024, 0, 1, 12), secrets)).toBe("TERMO")
    expect(answerOn(new Date(2026, 11, 22, 12), secrets)).toBe("TECLA")
    expect(secrets.size).toBe(1442)
  })
})
