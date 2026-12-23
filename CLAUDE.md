# SERMO

Jogo diário de palavras em português, mistura de Termo e Senha: o jogador vê só as quantidades de acertos, nunca quais letras acertou. Só front-end, sem servidor; o progresso fica no `localStorage`.

Stack: React 19, TypeScript, Vite, Tailwind 4, Vitest. Use Bun, não npm.

## Comandos

- `bun install`
- `bun run dev`
- `bun run check`: lint, tipos, testes e referências da documentação. Rode antes de concluir.
- `bunx vitest run src/core/gameEngine.test.ts`: um arquivo de teste só
- `bun run test:e2e`: testes do site no navegador, em `e2e/`. Na primeira vez, rode `bunx playwright install chromium`.
- `bun run build`

## Estrutura

- `src/core`: regras do jogo, sem React e sem `localStorage`
- `src/utils`: persistência, palavra do dia, texto de compartilhamento
- `src/hooks`: `useGame` liga as regras à interface
- `src/components`: `organisms` usa `molecules`, que usa `atoms`; nunca o contrário
- `src/data`: listas de palavras, mais de 10 mil linhas. Busque com `grep`, não leia inteiras.

Para módulos, fluxo de uma jogada e decisões: `docs/ARCHITECTURE.md`.

## Regras

- **Nunca reordene, insira ou remova palavras de `src/data/secrets.json` sem pedido explícito:** isso muda a palavra de todos os dias.
- Mudar o formato do `localStorage` afeta jogadores com partidas salvas.
- Limites do jogo vêm de `src/core/constants.ts`; não escreva 5 ou 8 direto no código.
- Valores de cor ficam em `:root`, no `src/index.css`; classes por estado, em `src/components/colors.ts`.
- Textos da interface em português.
- Os testes de `e2e/` cobrem o funcionamento, não a aparência: confira mudanças visuais no navegador, em tela larga e de celular.
- Os `data-testid` dos componentes são usados pelos testes de `e2e/`.
