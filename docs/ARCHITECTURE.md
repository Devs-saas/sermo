# Arquitetura

## Módulos

| Arquivo | Responsabilidade | Principais exports |
| --- | --- | --- |
| `src/core/constants.ts` | Limites do jogo | `WORD_LENGTH`, `MAX_ATTEMPTS` |
| `src/core/types.ts` | Contratos entre as camadas | `GuessResult`, `PersistedGame`, `PlayerStatistics`, `ColorState` |
| `src/core/dictionary.ts` | Palavras válidas e respostas, sem acento | `Dictionary` |
| `src/core/evaluateGuess.ts` | Avaliação de um chute | `evaluateGuess` (contagens), `evaluateGuessPositions` (por letra) |
| `src/core/gameEngine.ts` | Estado e regras de uma partida | `GameEngine` |
| `src/core/statistics.ts` | Cálculo das estatísticas | `addFinishedGame`, `emptyStatistics`, `LOSS_INDEX` |
| `src/utils/getDailyAnswer.ts` | Resposta do dia | `getDailyAnswer` |
| `src/utils/storage.ts` | Único acesso às partidas e estatísticas no `localStorage` | `saveGame`, `loadGame`, `saveGameStatistics`, `loadStatistics` |
| `src/utils/shareText.ts` | Texto de compartilhamento | `formatShareText` |
| `src/hooks/useGame.ts` | Liga `GameEngine` e `storage` ao React | `useGame` |
| `src/hooks/usePlayerStatistics.ts` | Lê as estatísticas para a interface | `usePlayerStatistics` |
| `src/components/colors.ts` | Classes de cor por estado | `letterColors`, `keyColors`, `counterColors` |

Na interface, `src/components/organisms/GameBoard.tsx` monta a tela do jogo e `src/components/organisms/HeaderComponent.tsx`, o topo com a ajuda. Os demais componentes só recebem props, exceto `src/components/molecules/ResultModal.tsx`, que lê as estatísticas.

## Fluxo de uma jogada

1. `WordInput` recebe a tecla. O teclado físico chega por um listener na `window`; o `Keyboard` da tela, por `ref.handleKey`.
2. Com a palavra completa, Enter chama `useGame.submitGuess`.
3. `GameEngine.submitGuess` valida no `Dictionary`, avalia e atualiza o status. Palavra inválida lança erro, que `useGame` expõe por 900 ms em `error`.
4. `useGame` copia o estado do motor para o React e grava a partida. No fim do jogo, grava também as estatísticas.
5. `GameBoard` redesenha as linhas e abre o `ResultModal`.

As cores que o jogador marca ao clicar nas letras são anotações: vivem no estado de `LetterBox` e `GameBoard`, não vão para o `GameEngine` e se perdem ao recarregar.

## Testes

- `src/**/*.test.ts`: regras e persistência, com Vitest.
- `e2e/`: o site no navegador, com Playwright, sobre o build de produção. `e2e/fixtures.ts` fixa a data, então a resposta é conhecida, e bloqueia a internet.
- `.github/workflows/ci.yml` roda os dois em cada pull request e na `main`.

## Decisões

- **Sem servidor.** A resposta é calculada no navegador e a lista vai no bundle, então pode ser descoberta por quem procurar. Em troca, não há custo nem login.
- **Só contagens para o jogador.** É o que diferencia o SERMO do Termo. `evaluateGuessPositions` dá o resultado por letra e ainda não é usado na interface; não o mostre durante a partida.
- **O estado da partida é refeito pelos chutes.** Ao recarregar, o motor reprocessa os chutes salvos em vez de confiar no status gravado.
- **Uma palavra por linha nos JSON.** Em uma linha só, qualquer busca devolvia o arquivo inteiro.
