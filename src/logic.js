// Pure helpers, kept free of React so they can be tested with `npm test`.
export const dayKey = (d = new Date()) => d.toDateString();
const yesterdayKey = now => dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));

/** A streak only counts if the last quiz was today or yesterday. */
export function liveStreak(streak, lastDay, now = new Date()) {
  return lastDay === dayKey(now) || lastDay === yesterdayKey(now) ? streak : 0;
}
export function nextStreak(streak, lastDay, now = new Date()) {
  if (lastDay === dayKey(now)) return Math.max(streak, 1);
  return liveStreak(streak, lastDay, now) + 1;
}

/** Same number all day, a different one tomorrow. */
export function dayNumber(now = new Date()) {
  return Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
}

export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function shuffleOptions(q, random = Math.random) {
  const right = q.options[q.answer];
  const options = shuffle(q.options, random);
  return { ...q, options, answer: options.indexOf(right) };
}

/** Five questions that stay the same for the whole day. */
export function dailyPick(questions, now = new Date(), n = 5) {
  let seed = dayNumber(now);
  const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  return shuffle(questions, random).slice(0, n).map(q => shuffleOptions(q, random));
}

/** Reads the question array out of an AI reply and drops anything malformed. */
export function parseQuestions(text) {
  const from = text.indexOf('['), to = text.lastIndexOf(']');
  if (from < 0 || to <= from) return [];
  let list;
  try { list = JSON.parse(text.slice(from, to + 1)); } catch { return []; }
  if (!Array.isArray(list)) return [];
  return list.filter(x => x && typeof x.q === 'string' && x.q.trim()
    && Array.isArray(x.options) && x.options.length === 4
    && x.options.every(o => typeof o === 'string' || typeof o === 'number')
    && new Set(x.options.map(String)).size === 4
    && Number.isInteger(x.answer) && x.answer >= 0 && x.answer <= 3)
    .map(x => ({ q: x.q.trim(), options: x.options.map(String), answer: x.answer, why: String(x.why || '') }));
}

/** "quiz me on volcanoes" -> "volcanoes"; anything else -> null (it is a chat message). */
export function quizTopic(message) {
  const m = message.trim().match(/^(?:please\s+)?(?:quiz me|(?:make|create|start|give)(?: me)? a quiz|quiz)\s+(?:on|about)\s+(.+?)[.?!]*$/i);
  return m ? m[1].trim() : null;
}
