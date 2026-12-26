import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyPick, liveStreak, nextStreak, parseQuestions, quizTopic, shuffleOptions, dayKey } from '../src/logic.js';
import { BANK, ALL_CATS, COURSES } from '../src/data.js';
import { STR } from '../src/i18n.js';
import { ART } from '../src/artData.js';

const day = (d) => new Date(2026, 11, d, 12);

test('streak resets after a missed day', () => {
  assert.equal(liveStreak(4, dayKey(day(25)), day(26)), 4);
  assert.equal(liveStreak(4, dayKey(day(24)), day(26)), 0);
  assert.equal(nextStreak(4, dayKey(day(25)), day(26)), 5);
  assert.equal(nextStreak(4, dayKey(day(26)), day(26)), 4);
  assert.equal(nextStreak(4, dayKey(day(20)), day(26)), 1);
});

test('daily quiz is fixed for the day and changes the next', () => {
  assert.deepEqual(dailyPick(BANK.Science, day(26)), dailyPick(BANK.Science, day(26)));
  assert.notDeepEqual(dailyPick(BANK.Science, day(26)), dailyPick(BANK.Science, day(27)));
});

test('shuffling keeps the right answer', () => {
  for (const q of Object.values(BANK).flat()) {
    const s = shuffleOptions(q);
    assert.equal(s.options[s.answer], q.options[q.answer]);
    assert.equal(new Set(s.options).size, 4, q.q);
  }
});

test('AI replies are checked', () => {
  const good = '{"q":"2+2?","options":["4","3","2","1"],"answer":0,"why":"sum"}';
  assert.equal(parseQuestions('Sure!\n```json\n[' + good + ']\n```').length, 1);
  assert.equal(parseQuestions('[{"q":"x","options":["a","a","b","c"],"answer":0}]').length, 0);
  assert.equal(parseQuestions('[{"q":"x","options":["a","b","c","d"],"answer":"0"}]').length, 0);
  assert.equal(parseQuestions('sorry, I cannot').length, 0);
});

test('quiz requests are told apart from chat', () => {
  assert.equal(quizTopic('Quiz me on volcanoes!'), 'volcanoes');
  assert.equal(quizTopic('make me a quiz about the Roman Empire'), 'the Roman Empire');
  assert.equal(quizTopic('Why is the sky blue?'), null);
});

test('every category, language and picture is complete', () => {
  for (const c of ALL_CATS) assert.ok(BANK[c].length >= 10, c);
  for (const c of COURSES) assert.ok(ART[c.art], c.art);
  for (const [code, s] of Object.entries(STR)) {
    for (const k of Object.keys(STR.en)) assert.ok(s[k] !== undefined, `${code}.${k}`);
  }
});
