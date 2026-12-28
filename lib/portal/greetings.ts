export type GreetingPeriod =
  'late-night' | 'early' | 'morning' | 'afternoon' | 'evening' | 'night'

export const GREETINGS: Record<GreetingPeriod, readonly string[]> = {
  'late-night': [
    'Hi, night owl, {name}.',
    'A quiet moment, {name}?',
    'Still here, {name}? Welcome.',
    'The night is yours, {name}.',
    'A little late-night learning, {name}?',
    'Good to have you here, {name}.',
    'Taking a quiet moment, {name}?',
    'Hello from the quiet hours, {name}.',
  ],
  early: [
    'An early start, {name}.',
    'Good morning, early bird.',
    'A fresh start, {name}.',
    'Up with the morning, {name}?',
    'Hello, {name}. A new day awaits.',
    'One small step to start the day, {name}.',
    'Good morning. Make it your own, {name}.',
    'A little space before the day begins, {name}.',
  ],
  morning: [
    'Good morning, {name}.',
    'Morning, {name}. Ready when you are.',
    'A new day to grow, {name}.',
    'Let’s make a little progress, {name}.',
    'A fresh chapter, {name}.',
    'Hello, {name}. Where shall we begin?',
    'Good to see you this morning, {name}.',
    'Start with a little curiosity, {name}.',
  ],
  afternoon: [
    'Good afternoon, {name}.',
    'How’s your day going, {name}?',
    'A little afternoon progress, {name}?',
    'Welcome back, {name}. Find your next step.',
    'Take a moment for yourself, {name}.',
    'Hello again, {name}.',
    'There’s still room to grow today, {name}.',
    'A fresh perspective, {name}?',
  ],
  evening: [
    'Good evening, {name}.',
    'A moment to reflect, {name}?',
    'Welcome to your evening space, {name}.',
    'Good to see you, {name}. Settle in.',
    'Let’s make this time count, {name}.',
    'An evening chapter, {name}.',
    'Your next step is here, {name}.',
    'A little learning before you wind down, {name}?',
  ],
  night: [
    'Hi, night owl, {name}.',
    'Winding down, {name}?',
    'A quiet chapter to end the day, {name}.',
    'Welcome back this evening, {name}.',
    'A little reflection, {name}?',
    'Make a little space for yourself, {name}.',
    'Good to have you here tonight, {name}.',
    'One thoughtful step, {name}.',
  ],
}

export function greetingPeriod(hour: number): GreetingPeriod {
  if (hour < 5) return 'late-night'
  if (hour < 8) return 'early'
  if (hour < 12) return 'morning'
  if (hour < 17) return 'afternoon'
  if (hour < 21) return 'evening'
  return 'night'
}

export function chooseGreeting(
  period: GreetingPeriod,
  recent: readonly string[],
  random = Math.random,
) {
  const options = GREETINGS[period]
  const available = options.filter((text) => !recent.includes(text))
  const pool = available.length
    ? available
    : options.filter((text) => text !== recent.at(-1))
  return pool[
    Math.min(pool.length - 1, Math.floor(Math.max(0, random()) * pool.length))
  ]
}

export function formatGreeting(template: string, name: string) {
  const first = name.trim().split(/\s+/)[0] || 'there'
  return template.replaceAll('{name}', first)
}
