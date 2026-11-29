import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGS } from './i18n';

// Free Gemini model. If Google renames it, change this one line.
export const MODEL = 'gemini-2.5-flash';

export async function generateQuiz(topic, apiKey, { lang = 'en', aud = 'adult' } = {}, n = 5) {
  const langName = (LANGS.find(l => l.code === lang) || LANGS[0]).ai;
  const who = aud === 'kid' ? 'children aged 6 to 12: simple words, short questions, fun facts' : 'adults: a moderate challenge with interesting facts';
  const cacheKey = `quiz:${lang}:${aud}:` + topic.toLowerCase().trim();
  const cached = await AsyncStorage.getItem(cacheKey);
  if (cached) return JSON.parse(cached);

  const prompt = `Write ${n} multiple-choice quiz questions about "${topic}" for ${who}. ` +
    `Write every question, option and explanation in ${langName}. Keep the JSON keys in English. ` +
    `Return only a JSON array: [{"q":"question","options":["a","b","c","d"],"answer":0,"why":"one short sentence explaining the answer"}]. ` +
    `"answer" is the index (0-3) of the correct option. Keep options short.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' },
      }),
    }
  );
  if (!res.ok) throw new Error(res.status === 400 || res.status === 403 ? 'API key rejected. Check it in Settings.' : 'AI request failed (' + res.status + ').');
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
  const arr = JSON.parse(text.replace(/```json|```/g, '').trim());
  const qs = arr.filter(x => x.q && Array.isArray(x.options) && x.options.length === 4 && x.answer >= 0 && x.answer <= 3);
  if (!qs.length) throw new Error('The AI returned no usable questions. Try again.');
  await AsyncStorage.setItem(cacheKey, JSON.stringify(qs));
  return qs;
}
