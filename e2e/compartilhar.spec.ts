import { expect, test, TODAY } from "./fixtures"

const SHARE_TEXT = [
  "📍 O SERMO de hoje ta feito!!!",
  "",
  "🟢 Vitória em 1/8",
  "",
  "📊 100% de vitórias",
  "🔥 Sequência atual: 1",
  "🏆 Melhor sequência: 1",
  "",
  "Jogue também: http://localhost:4173",
].join("\n")

test.describe("compartilhar resultado", () => {
  test("copia o texto", async ({ game, page, context }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"])
    await game.start()
    await game.guess(TODAY.answer)
    await page.getByTestId("share-copy").click()

    await expect(page.getByText("Copiado para a área de transferência!")).toBeVisible()
    // o Windows devolve as quebras de linha como \r\n
    const copied = await page.evaluate(() => navigator.clipboard.readText())
    expect(copied.replaceAll("\r\n", "\n")).toBe(SHARE_TEXT)
  })

  test("abre o WhatsApp com o texto pronto", async ({ game, page }) => {
    await game.start()
    await game.guess(TODAY.answer)

    const request = page.waitForRequest(/api\.whatsapp\.com/)
    await page.getByTestId("share-whatsapp").click()
    const url = new URL((await request).url())
    expect(url.pathname).toBe("/send")
    expect(url.searchParams.get("text")).toBe(SHARE_TEXT)
  })

  test("usa o compartilhamento do aparelho quando existe", async ({ game, page }) => {
    await page.addInitScript(() => {
      navigator.share = async data => {
        document.documentElement.dataset.shared = JSON.stringify(data)
      }
    })
    await game.start()
    await game.guess(TODAY.answer)
    await page.getByTestId("share-linkedin").click()

    await expect(page.locator("html")).toHaveAttribute(
      "data-shared",
      JSON.stringify({ text: SHARE_TEXT, url: "http://localhost:4173" }),
    )
  })

  test("avisa quando não consegue compartilhar", async ({ game, page }) => {
    await page.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.reject(new Error("negado"))
    })
    await game.start()
    await game.guess(TODAY.answer)
    await page.getByTestId("share-copy").click()

    await expect(page.getByText("Não foi possível compartilhar.")).toBeVisible()
  })
})
