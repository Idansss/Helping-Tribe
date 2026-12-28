export function normalizeSearch(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function searchPortalPages<
  T extends { label: string; description: string; href: string; group: string },
>(targets: T[], query: string) {
  const normalized = normalizeSearch(query)
  if (!normalized) return targets.slice(0, 8)
  const words = normalized
    .split(/\s+/)
    .map((word) =>
      word.length > 3 && word.endsWith('s') ? word.slice(0, -1) : word,
    )
  return targets
    .map((target) => {
      const label = normalizeSearch(target.label)
      const haystack = normalizeSearch(
        `${target.label} ${target.description} ${target.group} ${target.href}`,
      )
      if (!words.every((word) => haystack.includes(word)))
        return { target, score: -1 }
      return {
        target,
        score:
          label === normalized
            ? 100
            : label.startsWith(normalized)
              ? 80
              : label.includes(normalized)
                ? 60
                : words.filter((word) => label.includes(word)).length * 10,
      }
    })
    .filter((result) => result.score >= 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map((result) => result.target)
}
