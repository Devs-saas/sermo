---
paths:
  - "src/data/**"
  - "src/core/dictionary.ts"
  - "src/core/statistics.ts"
  - "src/hooks/useGame.ts"
  - "src/utils/getDailyAnswer.ts"
  - "src/utils/storage.ts"
---

# Palavras e persistência

- A resposta do dia é `secrets[dias desde 01/01/2024 % tamanho da lista]`. A ordem e o tamanho de `secrets.json` são o calendário publicado; `src/utils/getDailyAnswer.test.ts` falha se mudarem.
- `guesses.json` pode crescer em qualquer ordem. As respostas já contam como chutes válidos, não precisam ser repetidas nele.
- Os JSON guardam acentos. `Dictionary` compara sem acento e em maiúsculas; o jogador digita só de A a Z.
- Chaves do `localStorage`: `game-AAAA-MM-DD` (data local, `PersistedGame`) e `stats` (`PlayerStatistics`). Não há versão de formato: aceite dados antigos.
- `playedGameAttempts` tem 9 posições: vitórias em 1 a 8 tentativas e, na última (`LOSS_INDEX`), derrotas.
- Ao recarregar, `useGame` refaz a partida com `GameEngine.restoreGuesses`, que não consulta o dicionário. O `status` e o `feedback` salvos não são lidos.
- `HeaderComponent` abre a ajuda quando o `localStorage` está vazio. Gravar qualquer chave na abertura impede isso.
