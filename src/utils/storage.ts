import type { PersistedGame, PlayerStatistics } from "../core/types";
import { addFinishedGame } from "../core/statistics";

const STATS_STORAGE_KEY = 'stats';

export function getDateKey(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `game-${yyyy}-${mm}-${dd}`;
}

export function saveGame(key: string, game: PersistedGame) {
  localStorage.setItem(key, JSON.stringify(game));
}

export function loadGame(key: string): PersistedGame | null {
  const data = localStorage.getItem(key);
  if (!data) return null;
  return JSON.parse(data);
}

export function saveGameStatistics(game: PersistedGame): PlayerStatistics {
  const statistics = addFinishedGame(loadStatistics(), game);
  localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(statistics));
  return statistics;
}

export function loadStatistics() : PlayerStatistics | null {
  const data = localStorage.getItem(STATS_STORAGE_KEY);
  if (!data) return null
  return JSON.parse(data);
}