const MS_PER_DAY = 1000 * 60 * 60 * 24

export function getDailyAnswer(
  answers: Set<string>
): string {
  const today = new Date()

  // Data local lida como UTC: todo dia tem 24 horas, mesmo onde há horário de verão.
  const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const dayIndex = (todayUtc - Date.UTC(2024, 0, 1)) / MS_PER_DAY

  const answersArray = Array.from(answers)

  return answersArray[dayIndex % answersArray.length]
}
