import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, KeyboardAvoidingView, Platform, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BlurTargetView } from 'expo-blur';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ALL_CATS, BANK, CAT_ART, COURSES } from './src/data';
import { STR } from './src/i18n';
import { chat, generateQuiz } from './src/ai';
import { dailyPick, dayKey, dayNumber, liveStreak, nextStreak, quizTopic, shuffle, shuffleOptions } from './src/logic';
import { Background } from './src/scene';
import { Button, Glass, GlassContext, GLASS_DEFAULTS, H, Intro, NavBar, stylesFor } from './src/ui';
import { THEMES, ThemeContext } from './src/theme';
import { setSoundOn } from './src/sound';
import Home from './src/screens/Home';
import Quiz from './src/screens/Quiz';
import Results from './src/screens/Results';
import Assistant from './src/screens/Assistant';
import Stats from './src/screens/Stats';
import Settings from './src/screens/Settings';

const PREFS = { theme: 'night', sound: true, seen: ALL_CATS, lang: 'en', aud: 'adult', aiOn: true, cats: ALL_CATS, glass: GLASS_DEFAULTS };
const STATS = { played: 0, correct: 0, total: 0, best: {}, streak: 0, lastDay: '' };
const save = (key, value) => AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => {});
const load = async key => { try { return JSON.parse(await AsyncStorage.getItem(key)); } catch { return null; } };
const pickOne = a => a[Math.floor(Math.random() * a.length)];

/** Reads saved data, carrying over what version 1 stored. */
async function restore() {
  const get = k => AsyncStorage.getItem(k).catch(() => null);
  let prefs = await load('prefs');
  if (!prefs) {
    const [lang, aud, aiOn] = await Promise.all([get('lang'), get('aud'), get('aiOn')]);
    const cats = await load('cats');
    prefs = { ...(lang && { lang }), ...(aud && { aud }), ...(aiOn && { aiOn: aiOn === '1' }), ...(cats && { cats }) };
  }
  // Categories added after someone saved their choice start switched on.
  if (prefs.cats) {
    const seen = prefs.seen || ALL_CATS.slice(0, 8);
    prefs.cats = [...prefs.cats, ...ALL_CATS.filter(c => !seen.includes(c) && !prefs.cats.includes(c))];
  }
  prefs.seen = ALL_CATS;
  let stats = await load('stats');
  if (!stats) stats = { streak: +(await get('streak')) || 0, lastDay: (await get('lastDay')) || '' };
  AsyncStorage.removeItem('apiKey').catch(() => {}); // version 1 needed a key; this one does not
  return {
    prefs: { ...PREFS, ...prefs, glass: { ...GLASS_DEFAULTS, ...prefs.glass } },
    stats: { ...STATS, ...stats },
  };
}

export default function App() {
  const [prefs, setPrefs] = useState(PREFS);
  const [stats, setStats] = useState(STATS);
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(true);
  const [tab, setTab] = useState('home');
  const [quiz, setQuiz] = useState(null);
  const [result, setResult] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatBusy, setChatBusy] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const request = useRef(null);
  const target = useRef(null);

  useEffect(() => {
    restore().then(r => { setSoundOn(r.prefs.sound); setPrefs(r.prefs); setStats(r.stats); }).catch(() => {}).finally(() => setReady(true));
    return () => request.current?.abort();
  }, []);

  useEffect(() => { setSoundOn(prefs.sound); }, [prefs.sound]);

  const theme = THEMES[prefs.theme] || THEMES.night;
  const t = stylesFor(theme);
  const tr = k => STR[prefs.lang]?.[k] ?? STR.en[k];
  const names = {
    cat: c => STR[prefs.lang]?.cats?.[c] || c,
    course: c => STR[prefs.lang]?.courseNames?.[c.id] || [c.name, c.sub],
  };
  const set = patch => setPrefs(p => { const next = { ...p, ...patch }; save('prefs', next); return next; });
  const streak = liveStreak(stats.streak, stats.lastDay);

  const cancel = () => { request.current?.abort(); request.current = null; setLoading(false); };
  const play = next => {
    setResult(null);
    setQuiz({ ...next, run: Date.now() });
  };
  const goHome = () => { cancel(); setQuiz(null); setResult(null); setTab('home'); };

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (loading) { cancel(); return true; }
      if (quiz || result || tab !== 'home') { goHome(); return true; }
      return false;
    });
    return () => sub.remove();
  });

  /** Makes an AI quiz behind a cancellable overlay. `fallback` runs if no AI answers. */
  const aiQuiz = async (topic, meta, fallback) => {
    cancel();
    const mine = (request.current = new AbortController());
    setNotice(''); setLoading(true);
    try {
      const qs = await generateQuiz(topic, prefs, mine.signal);
      if (request.current === mine) { setLoading(false); meta.keep?.(qs); play({ ...meta, qs }); }
    } catch {
      if (request.current !== mine) return;
      setLoading(false);
      if (fallback) { setNotice(`${tr('aiFail')} ${tr('offlineNote')}`); fallback(); } else setNotice(tr('aiFail'));
    }
  };

  const offline = (cat, name) => play({ cat, art: CAT_ART[cat], name, qs: shuffle(BANK[cat]).slice(0, 5).map(q => shuffleOptions(q)) });

  const openCourse = c => {
    setNotice('');
    const [name] = names.course(c);
    if (prefs.lang !== 'en' && prefs.aiOn) aiQuiz(c.name, { cat: c.cat, art: c.art, name }, () => offline(c.cat, name));
    else offline(c.cat, name);
  };

  const daily = async () => {
    setNotice('');
    const cat = ALL_CATS[dayNumber() % ALL_CATS.length];
    const meta = { cat, art: CAT_ART[cat], name: tr('daily') };
    const fallback = () => play({ ...meta, qs: dailyPick(BANK[cat]) });
    if (prefs.lang === 'en' || !prefs.aiOn) return fallback();
    const id = `${dayKey()}|${prefs.lang}|${prefs.aud}`;
    const saved = await load('daily');
    if (saved?.id === id) return play({ ...meta, qs: saved.qs });
    aiQuiz(cat, { ...meta, keep: qs => save('daily', { id, qs }) }, fallback);
  };

  const surprise = () => {
    const course = pickOne(COURSES.filter(c => prefs.cats.includes(c.cat)));
    const [name] = names.course(course);
    if (!prefs.aiOn) return offline(course.cat, name);
    const angle = pickOne(['surprising facts', 'famous firsts', 'myths and truths', 'records', 'everyday examples']);
    aiQuiz(`${course.cat}: ${angle}`, { cat: course.cat, art: course.art, name }, () => offline(course.cat, name));
  };

  const finish = answers => {
    const score = quiz.qs.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const pct = Math.round((100 * score) / quiz.qs.length);
    const next = {
      played: stats.played + 1,
      correct: stats.correct + score,
      total: stats.total + quiz.qs.length,
      best: quiz.cat ? { ...stats.best, [quiz.cat]: Math.max(stats.best[quiz.cat] ?? 0, pct) } : stats.best,
      streak: nextStreak(stats.streak, stats.lastDay),
      lastDay: dayKey(),
    };
    setStats(next); save('stats', next);
    H.win();
    setResult({ quiz, answers, score });
    setQuiz(null);
  };

  const say = m => setMessages(list => [...list, m].slice(-40)); // short history, light on memory
  const talk = async (text, topic) => {
    if (chatBusy) return;
    const history = [...messages.filter(m => !m.error).map(({ role, content }) => ({ role, content })), { role: 'user', content: text }];
    say({ role: 'user', content: text });
    setChatBusy(true);
    try {
      if (topic) {
        const qs = await generateQuiz(topic, prefs);
        say({ role: 'assistant', content: tr('ready'), quiz: { art: 'sparkle', name: topic, qs } });
      } else say({ role: 'assistant', content: await chat(history, prefs) });
    } catch {
      say({ role: 'assistant', content: tr('aiFail'), error: true });
    }
    setChatBusy(false);
  };

  const explain = q => {
    setResult(null); setTab('ai');
    talk(`Explain why "${q.options[q.answer]}" is the answer to: ${q.q}`);
  };

  let body;
  if (quiz) body = <Quiz key={quiz.run} tr={tr} quiz={quiz} onBack={goHome} onFinish={finish} />;
  else if (result) body = <Results tr={tr} result={result} streak={streak} aiOn={prefs.aiOn} onHome={goHome} onExplain={explain} notice={notice}
    onNew={() => { const { cat, art, name } = result.quiz; aiQuiz(cat || name, { cat, art, name }, cat ? () => offline(cat, name) : undefined); }}
    onAgain={() => play({ ...result.quiz, qs: result.quiz.qs.map(q => shuffleOptions(q)) })} />;
  else if (tab === 'ai') body = <Assistant tr={tr} messages={messages} busy={chatBusy} onStart={play}
    onSend={text => talk(text, quizTopic(text))} onQuiz={text => talk(text, quizTopic(text) || text)} />;
  else if (tab === 'stats') body = <Stats tr={tr} names={names} stats={stats} streak={streak} onReset={() => { setStats(STATS); save('stats', STATS); }} />;
  else if (tab === 'settings') body = <Settings tr={tr} names={names} prefs={prefs} set={set} />;
  else body = <Home tr={tr} names={names} streak={streak} cats={prefs.cats} aiOn={prefs.aiOn} notice={notice}
    onTopic={topic => aiQuiz(topic, { art: 'sparkle', name: topic })} onSurprise={surprise} onDaily={daily} onCourse={openCourse} />;

  const glass = useMemo(() => ({ ...prefs.glass, target }), [prefs.glass]);
  const tabs = [['home', tr('tabHome')], ['ai', tr('tabAi')], ['stats', tr('tabStats')], ['settings', tr('settings')]];

  return (
    <SafeAreaProvider>
      <StatusBar style={theme.dark ? 'light' : 'dark'} />
      <ThemeContext.Provider value={theme}>
      <GlassContext.Provider value={glass}>
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
          <BlurTargetView ref={target} style={{ flex: 1 }}>
            <Background theme={theme} />
            <SafeAreaView style={{ flex: 1 }}>
              <KeyboardAvoidingView style={{ flex: 1 }} behavior="padding" enabled={Platform.OS !== 'web'}>
                {ready && body}
              </KeyboardAvoidingView>
            </SafeAreaView>
          </BlurTargetView>
          {!quiz && !result && (
            <SafeAreaView edges={['bottom']} pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 140 }}>
              <View style={{ flex: 1 }} pointerEvents="box-none">
                <NavBar tabs={tabs} active={tab} onSelect={id => { setNotice(''); setTab(id); }} />
              </View>
            </SafeAreaView>
          )}
          {loading && (
            <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, justifyContent: 'center', padding: 30, backgroundColor: 'rgba(23,37,84,0.45)' }}>
              <Glass floating style={{ padding: 24, gap: 16 }}>
                <Text style={[t.h2, { textAlign: 'center' }]}>✨ {tr('making')}</Text>
                <Button ghost title={tr('cancel')} onPress={cancel} />
              </Glass>
            </View>
          )}
          {intro && ready && <Intro madeBy={tr('madeBy')} onFinished={() => setIntro(false)} />}
        </View>
      </GlassContext.Provider>
      </ThemeContext.Provider>
    </SafeAreaProvider>
  );
}
