// Free AI with no API key. Public services, tried in order until one answers.
// OVHcloud documents anonymous use: 2 requests a minute, per IP and per model.
// LLM7 is a backup. If a service changes, edit this list only.
import { LANGS } from './i18n';
import { parseQuestions, shuffleOptions } from './logic';

const OVH = 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions';
export const PROVIDERS = [
  { url: OVH, model: 'gpt-oss-120b' },
  { url: OVH, model: 'Meta-Llama-3_3-70B-Instruct' },
  { url: OVH, model: 'gpt-oss-20b' },
  { url: 'https://api.llm7.io/v1/chat/completions', model: 'default' },
  { url: 'https://text.pollinations.ai/openai', model: 'openai-fast' }, // last resort: may now need a key
];

async function ask({ url, model }, messages, signal) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 30000);
  const cancel = () => stop.abort();
  signal?.addEventListener('abort', cancel);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, messages, max_tokens: 4000 }),
      signal: stop.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('Empty reply');
    return text;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', cancel);
  }
}

/** Returns the first reply that `read` accepts. */
async function firstAnswer(messages, read, signal) {
  for (const provider of PROVIDERS) {
    if (signal?.aborted) break;
    try {
      const out = read(await ask(provider, messages, signal));
      if (out) return out;
    } catch { /* busy, offline or changed: try the next one */ }
  }
  throw new Error('AI_UNAVAILABLE');
}

const describe = ({ lang, aud }) => ({
  language: (LANGS.find(l => l.code === lang) || LANGS[0]).ai,
  who: aud === 'kid'
    ? 'children aged 6 to 12: simple words, short questions, fun facts, nothing violent or adult'
    : 'adults: a moderate challenge with interesting facts',
});

export function generateQuiz(topic, prefs, signal, n = 5) {
  const { language, who } = describe(prefs);
  const prompt = `Write ${n} multiple-choice quiz questions about "${topic}" for ${who}. `
    + `Write every question, option and explanation in ${language}. Keep the JSON keys in English. `
    + 'Only use facts you are sure of. Return only a JSON array: '
    + '[{"q":"question","options":["a","b","c","d"],"answer":0,"why":"one short sentence"}]. '
    + '"answer" is the index (0-3) of the correct option. Keep options short.';
  return firstAnswer([{ role: 'user', content: prompt }], text => {
    const list = parseQuestions(text);
    return list.length >= 3 ? list.slice(0, n).map(q => shuffleOptions(q)) : null;
  }, signal);
}

export function chat(history, prefs, signal) {
  const { language, who } = describe(prefs);
  const system = `You are the friendly quiz tutor inside the Five-Minute Curiosity app. You are talking to ${who}. `
    + `Reply in ${language}, in plain text without markdown, in at most 90 words.`;
  return firstAnswer([{ role: 'system', content: system }, ...history.slice(-8)], text => text, signal);
}
