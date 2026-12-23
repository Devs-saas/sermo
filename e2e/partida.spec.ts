import { COLORS, expect, test, TODAY } from "./fixtures"

test.describe("digitação", () => {
  test.beforeEach(({ game }) => game.start())

  test("mostra o teclado inteiro na tela", async ({ game }) => {
    for (const key of [..."qwertyuiopasdfghjklzxcvbnm", "backspace", "enter"]) {
      await expect(game.key(key)).toBeInViewport({ ratio: 1 })
    }
  })

  test("aceita o teclado da tela", async ({ game }) => {
    for (const letter of "longa") await game.key(letter).click()
    await game.expectTyped("longa")

    await game.key("backspace").click()
    await game.expectTyped("long")
  })

  test("envia o chute pelo teclado da tela", async ({ game }) => {
    for (const letter of "longe") await game.key(letter).click()
    await game.key("enter").click()

    await expect(game.guesses).toHaveCount(1)
    await expect(game.guesses.getByTestId("letter")).toHaveText([..."LONGE"])
    await game.expectTyped("")
  })

  test("corrige uma letra com as setas ou clicando na casa", async ({ game, page }) => {
    await game.type("longe")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.press("ArrowRight")
    await game.type("c")
    await game.expectTyped("lonce")

    await game.currentLetters.first().click()
    await game.type("p")
    await game.expectTyped("ponce")
  })

  test("ignora números e não envia palavra incompleta", async ({ game, page }) => {
    await game.type("l1o2n3g")
    await page.keyboard.press("Enter")

    await game.expectTyped("long")
    await expect(game.guesses).toHaveCount(0)
  })
})

test.describe("chutes", () => {
  test.beforeEach(({ game }) => game.start())

  test("mostra as quantidades de acertos sem revelar as letras", async ({ game }) => {
    const row = await game.guess("longe")

    await game.expectCounters(row, 1, 1, 3)
    for (const letter of await row.getByTestId("letter").all()) {
      await expect(letter).toHaveCSS("background-color", COLORS.neutral)
    }
  })

  test("conta letra repetida só até a quantidade que existe na resposta", async ({ game }) => {
    await game.expectCounters(await game.guess("opcao"), 3, 0, 2)
  })

  test("gasta uma tentativa por chute", async ({ game }) => {
    await expect(game.emptyGuesses).toHaveCount(7)
    await game.guess("longe")
    await expect(game.emptyGuesses).toHaveCount(6)
  })

  test("recusa palavra inexistente sem gastar tentativa", async ({ game, page }) => {
    await game.type("qwert")
    await page.keyboard.press("Enter")

    await expect(page.locator(".animate-shake")).toHaveCount(5)
    await expect(page.locator(".animate-shake")).toHaveCount(0)
    await expect(game.guesses).toHaveCount(0)
    await expect(game.emptyGuesses).toHaveCount(7)

    await game.guess("longe")
    await expect(game.guesses).toHaveCount(1)
  })

  test("deixa anotar cores nas letras e repete no teclado", async ({ game }) => {
    const row = await game.guess("longe")
    const letter = row.getByTestId("letter").first()
    const key = game.key("l")

    for (const color of [COLORS.right, COLORS.wrongPlaced, COLORS.wrong]) {
      await letter.click()
      await expect(letter).toHaveCSS("background-color", color)
      await expect(key).toHaveCSS("background-color", color)
    }

    await letter.click()
    await expect(letter).toHaveCSS("background-color", COLORS.neutral)
    await expect(key).toHaveCSS("background-color", COLORS.neutralKey)
  })
})

test.describe("fim da partida", () => {
  test.beforeEach(({ game }) => game.start())

  test("vitória pinta a palavra de verde e mostra o resultado", async ({ game, page }) => {
    await game.guess("longe")
    const row = await game.guess(TODAY.answer)

    await expect(page.getByRole("heading", { name: "Você venceu!" })).toBeVisible()
    await expect(page.getByText("Com 2 tentativas.")).toBeVisible()
    await game.expectStatistics({ played: 1, winRate: 100, streak: 1, best: 1 })

    await game.closeModal()
    await expect(page.getByRole("heading", { name: "Você venceu!" })).toBeHidden()
    await game.expectCounters(row, 5, 0, 0)
    for (const letter of await row.getByTestId("letter").all()) {
      await expect(letter).toHaveCSS("background-color", COLORS.right)
    }
    await expect(game.currentLetters).toHaveCount(0)
  })

  test("derrota na oitava tentativa revela a palavra", async ({ game, page }) => {
    await game.lose()

    await expect(page.getByRole("heading", { name: "Você perdeu!" })).toBeVisible()
    await expect(page.getByText(TODAY.answer, { exact: true })).toBeVisible()
    await game.expectStatistics({ played: 1, winRate: 0, streak: 0, best: 0 })
    await expect(game.emptyGuesses).toHaveCount(0)
    await expect(game.currentLetters).toHaveCount(0)
  })
})
