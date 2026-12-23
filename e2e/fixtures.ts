import { test as base, expect, type Locator, type Page } from "@playwright/test"

// Respostas do calendário publicado (src/data/secrets.json) nestas datas.
export const TODAY = { date: "2026-03-25T12:00:00-03:00", answer: "LICAO" } // lição
export const TOMORROW = { date: "2026-03-26T12:00:00-03:00", answer: "ROCAR" } // roçar

export const COLORS = {
  neutral: "rgb(254, 249, 239)",
  right: "rgb(116, 214, 204)",
  wrongPlaced: "rgb(253, 223, 161)",
  wrong: "rgb(228, 163, 161)",
  neutralKey: "rgb(72, 67, 73)",
}

export class Game {
  readonly page: Page
  readonly guesses: Locator
  readonly emptyGuesses: Locator
  readonly currentLetters: Locator
  readonly help: Locator

  constructor(page: Page) {
    this.page = page
    this.guesses = page.getByTestId("guess")
    this.emptyGuesses = page.getByTestId("empty-guess")
    this.currentLetters = page.getByTestId("current-guess").getByTestId("letter")
    this.help = page.getByRole("heading", { name: "Como Jogar?" })
  }

  /** Abre o site como na primeira visita e fecha a ajuda. */
  async start() {
    await this.page.goto("/")
    await this.closeModal()
    await expect(this.help).toBeHidden()
  }

  async closeModal() {
    await this.page.getByRole("button", { name: "Fechar" }).click()
  }

  async goToDate(date: string) {
    await this.page.clock.setFixedTime(date)
    await this.page.reload()
  }

  key(name: string) {
    return this.page.getByTestId(`key-${name}`)
  }

  /** Digita no teclado físico. */
  async type(letters: string) {
    await this.page.keyboard.type(letters)
  }

  /** Digita, envia e espera a linha aparecer no tabuleiro. */
  async guess(word: string) {
    const row = this.guesses.nth(await this.guesses.count())
    await this.type(word)
    await this.expectTyped(word)
    await this.page.keyboard.press("Enter")
    await expect(row.getByTestId("letter")).toHaveText(word.toUpperCase().split(""))
    return row
  }

  async lose() {
    for (let i = 0; i < 8; i++) await this.guess("longe")
  }

  /** Use "" para uma casa vazia. */
  async expectTyped(word: string | string[]) {
    const letters = [...word].map(letter => letter.toLowerCase())
    while (letters.length < 5) letters.push("")
    await expect(this.currentLetters).toHaveText(letters)
  }

  async expectCounters(row: Locator, green: number, yellow: number, red: number) {
    await expect(row.getByTestId("counter-green")).toHaveText(String(green))
    await expect(row.getByTestId("counter-yellow")).toHaveText(String(yellow))
    await expect(row.getByTestId("counter-red")).toHaveText(String(red))
  }

  /** Confere os quatro números das estatísticas no modal de resultado. */
  async expectStatistics(stats: { played: number; winRate: number; streak: number; best: number }) {
    const stat = (value: string, label: string) =>
      expect(this.page.getByText(label, { exact: true }).locator("..")).toHaveText(`${value}${label}`)

    await stat(String(stats.played), "jogos")
    await stat(`${stats.winRate}%`, "de vitórias")
    await stat(String(stats.streak), "sequência de vitórias")
    await stat(String(stats.best), "melhor sequência")
  }
}

export const test = base.extend<{ game: Game }>({
  game: async ({ page, baseURL }, provide) => {
    const errors: string[] = []
    page.on("pageerror", error => errors.push(error.message))

    // Sem internet: fontes externas não podem atrasar nem derrubar os testes.
    await page.route(url => url.origin !== baseURL, route => route.abort())
    // Sem a fonte de ícones, o nome do ícone aparece por extenso e alarga a página no celular.
    await page.route(/Material\+Symbols/, route =>
      route.fulfill({ contentType: "text/css", body: ".material-symbols-outlined { overflow: hidden }" }),
    )
    await page.clock.setFixedTime(TODAY.date)

    await provide(new Game(page))

    expect(errors, "erros de JavaScript na página").toEqual([])
  },
})

export { expect }
