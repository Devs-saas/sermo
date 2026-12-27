import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { Dictionary } from "../core/dictionary"
import { getDailyAnswer } from "./getDailyAnswer"

const answers = new Set(["AAAAA", "BBBBB", "CCCCC"])

describe("getDailyAnswer", () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllEnvs()
  })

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

  it("gives every time zone the same answer on the same date, including daylight saving time", () => {
    const secrets = new Dictionary().getAnswersSet()
    const calendarIn = (timeZone: string) => {
      vi.stubEnv("TZ", timeZone)
      return Array.from({ length: 365 }, (_, day) => answerOn(new Date(2026, 0, 1 + day, 12), secrets))
    }

    const saoPaulo = calendarIn("America/Sao_Paulo")
    expect(new Set(saoPaulo).size).toBe(365)
    expect(calendarIn("Europe/Lisbon")).toEqual(saoPaulo)
    expect(calendarIn("America/New_York")).toEqual(saoPaulo)
  })

  // Falha se a ordem ou o tamanho de secrets.json mudar: isso troca a palavra de cada dia.
  it("keeps the published calendar", () => {
    const secrets = new Dictionary().getAnswersSet()
    expect(answerOn(new Date(2024, 0, 1, 12), secrets)).toBe("TERMO")
    expect(answerOn(new Date(2026, 11, 22, 12), secrets)).toBe("TECLA")
    expect(secrets.size).toBe(1442)
  })
})
