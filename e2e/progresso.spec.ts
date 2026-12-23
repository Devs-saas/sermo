import { expect, test, TODAY, TOMORROW } from "./fixtures"

test.describe("progresso salvo", () => {
  test.beforeEach(({ game }) => game.start())

  test("continua a partida ao recarregar", async ({ game, page }) => {
    await game.guess("longe")
    await game.guess("macro")
    await page.reload()

    await expect(game.guesses).toHaveCount(2)
    await game.expectCounters(game.guesses.nth(0), 1, 1, 3)
    await game.expectCounters(game.guesses.nth(1), 2, 1, 2)
    await expect(game.emptyGuesses).toHaveCount(5)
  })

  test("não deixa jogar de novo no mesmo dia nem conta a partida duas vezes", async ({ game, page }) => {
    await game.guess(TODAY.answer)
    await page.reload()

    await expect(page.getByRole("heading", { name: "Você venceu!" })).toBeVisible()
    await game.expectStatistics({ played: 1, winRate: 100, streak: 1, best: 1 })
    await expect(game.currentLetters).toHaveCount(0)
  })

  test("começa outra palavra no dia seguinte e soma as estatísticas", async ({ game, page }) => {
    await game.guess(TODAY.answer)
    await expect(page.getByRole("heading", { name: "Você venceu!" })).toBeVisible()

    await game.goToDate(TOMORROW.date)
    await expect(game.guesses).toHaveCount(0)
    await expect(game.emptyGuesses).toHaveCount(7)

    await game.guess(TOMORROW.answer)
    await game.expectStatistics({ played: 2, winRate: 100, streak: 2, best: 2 })
  })

  test("derrota zera a sequência e mantém a melhor", async ({ game }) => {
    await game.guess(TODAY.answer)
    await game.goToDate(TOMORROW.date)
    await game.lose()

    await game.expectStatistics({ played: 2, winRate: 50, streak: 0, best: 1 })
  })
})
