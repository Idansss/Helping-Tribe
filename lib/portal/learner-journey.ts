/** Course access is enforced by the existing course routes, not this display helper. */
export function currentJourneyModule<T extends { completed: boolean }>(
  modules: T[]
): T | undefined {
  return modules.find((module) => !module.completed) ?? modules.at(-1)
}

export function journeyPercent(
  modules: { completed: boolean }[],
  currentModuleProgress: number
) {
  if (!modules.length) return 0
  const completed = modules.filter((module) => module.completed).length
  const partial =
    completed === modules.length
      ? 0
      : Math.max(0, Math.min(100, currentModuleProgress))
  return Math.min(100, Math.round((completed * 100 + partial) / modules.length))
}
