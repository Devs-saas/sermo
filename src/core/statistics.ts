import { MAX_ATTEMPTS } from "./constants"
import type { PersistedGame, PlayerStatistics } from "./types"

/** Posição do histograma que conta derrotas. As anteriores contam vitórias em 1, 2, ... tentativas. */
export const LOSS_INDEX = MAX_ATTEMPTS

function emptyHistogram(): number[] {
  return Array(MAX_ATTEMPTS + 1).fill(0)
}

export function emptyStatistics(): PlayerStatistics {
  return {
    nGamesPlayed: 0,
    nGamesWon: 0,
    playedGameAttempts: emptyHistogram(),
    actualVictorySequence: 0,
    bestVictorySequence: 0,
  }
}

/** Soma uma partida terminada às estatísticas anteriores (`null` na primeira partida). */
export function addFinishedGame(previous: PlayerStatistics | null, game: PersistedGame): PlayerStatistics {
  const won = game.status === "won"
  const old = previous ?? emptyStatistics()

  // dados antigos podem não ter o histograma
  const playedGameAttempts = [...(old.playedGameAttempts ?? emptyHistogram())]
  playedGameAttempts[won ? game.attempts.length - 1 : LOSS_INDEX] += 1

  // na primeira partida a sequência começa em 1 mesmo com derrota
  const actualVictorySequence = won || !previous ? old.actualVictorySequence + 1 : 0

  return {
    nGamesPlayed: old.nGamesPlayed + 1,
    nGamesWon: old.nGamesWon + (won ? 1 : 0),
    playedGameAttempts,
    actualVictorySequence,
    bestVictorySequence: Math.max(old.bestVictorySequence, actualVictorySequence),
  }
}
