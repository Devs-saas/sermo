import { emptyStatistics } from "../core/statistics";
import type { PlayerStatistics } from "../core/types";
import { loadStatistics } from "../utils/storage";

export function usePlayerStatistics(): PlayerStatistics {
  return loadStatistics() ?? emptyStatistics()
}
