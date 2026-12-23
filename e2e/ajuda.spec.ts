import { COLORS, expect, test } from "./fixtures"

test.describe("ajuda", () => {
  test("abre sozinha só na primeira visita", async ({ game, page }) => {
    await page.goto("/")
    await expect(game.help).toBeVisible()
    await expect(page.getByText("8 tentativas")).toBeVisible()

    await game.closeModal()
    await expect(game.help).toBeHidden()

    await game.guess("longe")
    await page.reload()
    await expect(game.guesses).toHaveCount(1)
    await expect(game.help).toBeHidden()
  })

  test("reabre pelo botão do topo e fecha com Esc ou clicando fora", async ({ game, page }) => {
    await game.start()
    const openHelp = page.getByRole("banner").getByRole("button")

    await openHelp.click()
    await expect(game.help).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(game.help).toBeHidden()

    await openHelp.click()
    await expect(game.help).toBeVisible()
    await page.getByTestId("modal-backdrop").click({ position: { x: 5, y: 5 } })
    await expect(game.help).toBeHidden()
  })

  test("deixa experimentar as cores nas letras do exemplo", async ({ game, page }) => {
    await page.goto("/")
    const letter = page.getByTestId("letter").filter({ hasText: "S" })

    await expect(letter).toHaveCSS("background-color", COLORS.neutral)
    await letter.click()
    await expect(letter).toHaveCSS("background-color", COLORS.right)
    await expect(game.help).toBeVisible()
  })
})
