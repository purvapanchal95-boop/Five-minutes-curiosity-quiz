import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TextInput, StyleSheet, ActivityIndicator, Switch } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSES, ALL_CATS, CAT_ART } from './data';
import Art from './Art';
import { LANGS, STR } from './i18n';
import { generateQuiz } from './ai';
import { Glass, Tap, Appear, Pop, Countdown, H } from './ui';

const fmt = t => `0${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
const pickRandom = a => a[Math.floor(Math.random() * a.length)];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [course, setCourse] = useState(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [session, setSession] = useState(0);
  const [streak, setStreak] = useState(0);
  const [apiKey, setApiKey] = useState('');
  const [aiOn, setAiOn] = useState(true);
  const [cats, setCats] = useState(ALL_CATS.slice(0, 4));
  const [lang, setLang] = useState('en');
  const [aud, setAud] = useState('adult');
  const [panel, setPanel] = useState(false);
  const [topic, setTopic] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    AsyncStorage.multiGet(['apiKey', 'streak', 'aiOn', 'cats', 'lang', 'aud']).then(r => {
      setApiKey(r[0][1] || ''); setStreak(+r[1][1] || 0);
      if (r[2][1] !== null) setAiOn(r[2][1] === '1');
      if (r[3][1]) setCats(JSON.parse(r[3][1]));
      if (r[4][1]) setLang(r[4][1]);
      if (r[5][1]) setAud(r[5][1]);
    });
  }, []);
  const tr = k => (STR[lang] && STR[lang][k]) || STR.en[k];
  const catName = c => (STR[lang].cats && STR[lang].cats[c]) || c;
  const cname = c => (STR[lang].courseNames && STR[lang].courseNames[c.id] && STR[lang].courseNames[c.id][0]) || c.name;
  const csub = c => (STR[lang].courseNames && STR[lang].courseNames[c.id] && STR[lang].courseNames[c.id][1]) || c.sub;
  const chooseLang = code => { setLang(code); AsyncStorage.setItem('lang', code); };
  const chooseAud = a => { setAud(a); AsyncStorage.setItem('aud', a); };
  const toggleAi = v => { H.select(); setAiOn(v); AsyncStorage.setItem('aiOn', v ? '1' : '0'); };
  const toggleCat = c => {
    H.select();
    const n = cats.includes(c) ? cats.filter(x => x !== c) : [...cats, c];
    if (!n.length) return;
    setCats(n); AsyncStorage.setItem('cats', JSON.stringify(n));
  };

  const finish = async () => {
    const today = new Date().toDateString();
    if ((await AsyncStorage.getItem('lastDay')) !== today) {
      const next = streak + 1; setStreak(next);
      await AsyncStorage.multiSet([['lastDay', today], ['streak', String(next)]]);
    }
    H.success();
    setScreen('done');
  };
  const begin = c => {
    setPanel(false); setCourse(c); setI(0); setScore(0); setPicked(null); setSession(x => x + 1); setScreen('quiz');
  };

  const runAi = async (t, artName, label) => {
    setError('');
    if (!t.trim()) return;
    if (!apiKey) { setError(tr('needKey')); setScreen('home'); return; }
    setBusy(true);
    try { begin({ id: 'ai', art: artName || CAT_ART[t] || 'sparkle', name: label || t, qs: await generateQuiz(t, apiKey, { lang, aud }) }); }
    catch (e) { setError(e.message); setScreen('home'); }
    setBusy(false);
  };
  // Controller "surprise" button: AI on = AI quiz from a kept category; AI off = offline sample
  const surprise = () => {
    const pool = COURSES.filter(c => cats.includes(c.cat));
    if (aiOn && apiKey) return runAi(pickRandom(cats));
    if (aiOn && !apiKey) { setError(tr('needKey')); setScreen('home'); return; }
    begin(pickRandom(pool.length ? pool : COURSES));
  };

  // Non-English: open a course by having AI write it in the chosen language (needs AI on + key)
  const openCourse = c => (lang !== 'en' && aiOn && apiKey) ? runAi(c.name, c.art, cname(c)) : begin(c);
  const pick = k => { if (picked !== null) return; setPicked(k); if (k === course.qs[i].answer) { H.success(); setScore(s => s + 1); } else H.error(); };
  const next = () => { if (i >= course.qs.length - 1) return finish(); setI(i + 1); setPicked(null); };

  const list = COURSES.filter(c => cats.includes(c.cat));
  const daily = pickRandom(list.length ? list : COURSES);

  let body;
  if (screen === 'home') body = (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140, gap: 14 }} showsVerticalScrollIndicator={false} overScrollMode="never">
      <View style={s.top}>
        <Text style={s.h1}>{tr('courses')}</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}><Tap onPress={() => setScreen('settings')}><Glass flat radius={20} style={s.pill}><Text style={s.pillT}>🌐 {lang.toUpperCase()}</Text></Glass></Tap><Tap onPress={() => setScreen('settings')}><Glass flat radius={20} style={s.pill}><Text style={s.pillT}>🔥 {streak}</Text></Glass></Tap></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {cats.map(c => <Glass flat key={c} radius={18} style={s.chip}><Text style={s.chipT}>{catName(c)}</Text></Glass>)}
      </ScrollView>
      {aiOn && (
        <Glass style={{ padding: 16, gap: 10 }}>
          <Text style={s.cardT}>✨ {tr('quizAny')}</Text>
          <TextInput value={topic} onChangeText={setTopic} placeholder={tr('ph')} placeholderTextColor="#6b6b78" style={s.input} onSubmitEditing={() => runAi(topic)} />
          <Tap style={s.btn} onPress={() => runAi(topic)} disabled={busy}>{busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnT}>{tr('gen')}</Text>}</Tap>
        </Glass>)}
      {!!error && <Text style={s.err}>{error}</Text>}
      <Glass style={{ padding: 18 }} tint="rgba(255,236,170,0.4)">
        <View style={{ alignItems: 'center' }}><Art name="giraffe" size={130} /></View>
        <Text style={s.cardT}>{tr('daily')}</Text><Text style={s.mut}>{tr('dailySub')}</Text>
        <Tap style={s.play} onPress={() => openCourse(daily)}><Text style={{ color: '#fff' }}>▶</Text></Tap>
      </Glass>
      {list.map(c => (
        <Tap key={c.id} onPress={() => openCourse(c)}>
          <Glass flat radius={20} style={s.row}>
            <View style={s.emoji}><Art name={c.art} size={46} /></View>
            <View style={{ flex: 1 }}><Text style={s.rowT}>{cname(c)}</Text><Text style={s.mut}>{csub(c)}</Text></View>
            <Text style={s.mut}>{tr('min')}</Text>
          </Glass>
        </Tap>))}
    </ScrollView>);
  else if (screen === 'quiz') {
    const q = course.qs[i];
    body = (
      <View style={s.quiz}>
        <Tap onPress={() => setScreen('home')}><Text style={s.link}>{tr('back')}</Text></Tap>
        <Countdown key={session} seconds={300} onEnd={finish} label={tr('time')} style={s.timer} textStyle={s.mut} />
        <Text style={s.qh}>{tr('choose')}</Text>
        <View style={{ alignItems: 'center' }}><Art name={course.art} size={150} /></View>
        <Text style={s.qt}>{q.q}</Text>
        <View style={s.opts}>
          {q.options.map((o, k) => {
            const tint = picked === null ? undefined : k === q.answer ? 'rgba(120,220,150,0.55)' : k === picked ? 'rgba(255,120,120,0.55)' : undefined;
            return <Tap key={k} haptic="none" scaleTo={0.97} style={{ width: '48%' }} onPress={() => pick(k)}><Glass flat radius={22} tint={tint} style={{ padding: 14, alignItems: 'center' }}><Text style={s.optT}>{o}</Text></Glass></Tap>;
          })}
        </View>
        <Text style={s.why}>{picked === null ? '' : (picked === q.answer ? tr('right') : tr('wrong')) + (q.why || '')}</Text>
        <Tap style={[s.next, picked === null && { opacity: 0.35 }]} disabled={picked === null} onPress={next}>
          <Text style={s.btnT}>{i === course.qs.length - 1 ? tr('see') : tr('next')}</Text></Tap>
      </View>);
  } else if (screen === 'done') body = (
    <View style={s.quiz}>
      <Text style={{ fontSize: 90, textAlign: 'center', marginTop: 40 }}>{score === course.qs.length ? '🏆' : '🎉'}</Text>
      <Text style={s.h1c}>{tr('result').replace('{a}', score).replace('{b}', course.qs.length)}</Text>
      <Text style={[s.mut, { textAlign: 'center' }]}>{tr(streak === 1 ? 'streak1' : 'streakN').replace('{n}', streak)}</Text>
      <View style={{ height: 24 }} />
      {course.id !== 'ai' && <Tap style={s.next} onPress={() => begin(course)}><Text style={s.btnT}>{tr('again')}</Text></Tap>}
      <Tap style={{ marginTop: 10 }} onPress={() => setScreen('home')}><Glass radius={24} style={{ padding: 15, alignItems: 'center' }}><Text style={[s.btnT, { color: '#111' }]}>{tr('home')}</Text></Glass></Tap>
    </View>);
  else body = (
    <ScrollView contentContainerStyle={s.quizC}>
      <Tap onPress={() => setScreen('home')}><Text style={s.link}>{tr('back2')}</Text></Tap>
      <Text style={[s.h1, { marginTop: 16 }]}>{tr('settings')}</Text>
      <Text style={[s.cardT, { marginTop: 14 }]}>{tr('language')}</Text>
      <View style={s.wrap}>{LANGS.map(l => <Tap key={l.code} onPress={() => chooseLang(l.code)}><Glass flat radius={18} tint={lang === l.code ? 'rgba(17,17,17,0.85)' : undefined} style={s.chip}><Text style={[s.chipT, lang === l.code && { color: '#fff' }]}>{l.label}</Text></Glass></Tap>)}</View>
      <Text style={[s.cardT, { marginTop: 14 }]}>{tr('audience')}</Text>
      <View style={s.wrap}>{['kid', 'adult'].map(a => <Tap key={a} onPress={() => chooseAud(a)}><Glass flat radius={18} tint={aud === a ? 'rgba(17,17,17,0.85)' : undefined} style={s.chip}><Text style={[s.chipT, aud === a && { color: '#fff' }]}>{tr(a)}</Text></Glass></Tap>)}</View>
      <Text style={[s.mut, { marginVertical: 10 }]}>{tr('keyHelp')}</Text>
      <TextInput value={apiKey} onChangeText={setApiKey} placeholder={tr('keyPh')} placeholderTextColor="#6b6b78" autoCapitalize="none" autoCorrect={false} secureTextEntry style={s.input} />
      <Tap style={[s.btn, { marginTop: 12 }]} onPress={async () => { await AsyncStorage.setItem('apiKey', apiKey.trim()); setError(''); setScreen('home'); }}><Text style={s.btnT}>{tr('save')}</Text></Tap>
      <Glass radius={20} style={{ padding: 16, marginTop: 28, alignItems: 'center' }}><Text style={s.mut}>Five-Minute Curiosity</Text><Text style={s.cardT}>Made with ♥ by Purva Panchal</Text></Glass>
    </ScrollView>);

  const showBar = screen === 'home';
  return (
    <SafeAreaProvider>
      <LinearGradient colors={['#ffe9a8', '#ffc6e0', '#b9d4ff']} style={{ flex: 1 }}>
        <View renderToHardwareTextureAndroid shouldRasterizeIOS pointerEvents="none" style={[s.blob, { top: 80, left: -60, backgroundColor: '#ff9ec7' }]} />
        <View renderToHardwareTextureAndroid shouldRasterizeIOS pointerEvents="none" style={[s.blob, { top: 380, right: -80, backgroundColor: '#8fb8ff' }]} />
        <View renderToHardwareTextureAndroid shouldRasterizeIOS pointerEvents="none" style={[s.blob, { bottom: 60, left: 20, backgroundColor: '#ffd36b', width: 160, height: 160 }]} />
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar style="dark" />
          <Appear key={screen} style={{ flex: 1 }}>{body}</Appear>
          {showBar && panel && (
            <Pop style={s.panel}><Glass intensity={70}>
              <View style={{ padding: 16 }}>
                <Text style={s.cardT}>{tr('keep')}</Text>
                <Text style={[s.mut, { marginBottom: 8 }]}>{tr('keepHelp')}</Text>
                {ALL_CATS.map(c => (
                  <View key={c} style={s.sw}><Text style={s.rowT}>{catName(c)}</Text>
                    <Switch value={cats.includes(c)} onValueChange={() => toggleCat(c)} trackColor={{ true: '#111', false: 'rgba(0,0,0,0.15)' }} thumbColor="#fff" /></View>))}
              </View>
            </Glass></Pop>)}
          {showBar && (
            <Glass style={s.bar} radius={36} intensity={60}>
              <View style={s.barIn}>
                <Tap style={s.cb} onPress={() => setPanel(false)}><Text style={s.cbT}>🏠</Text></Tap>
                <Tap style={[s.cb, panel && s.cbOn]} onPress={() => setPanel(!panel)}><Text style={s.cbT}>🎛️</Text></Tap>
                <View style={s.aiSw}><Text style={s.aiL}>AI</Text><Switch value={aiOn} onValueChange={toggleAi} trackColor={{ true: '#111', false: 'rgba(0,0,0,0.15)' }} thumbColor="#fff" /></View>
                <Tap haptic="medium" style={[s.cb, s.cbOn]} onPress={surprise}><Text style={[s.cbT, { color: '#fff' }]}>🎲</Text></Tap>
              </View>
            </Glass>)}
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  quizC: { padding: 22, paddingBottom: 60 },
  blob: { position: 'absolute', width: 220, height: 220, borderRadius: 110, opacity: 0.7 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  h1: { fontSize: 26, fontWeight: '700', color: '#111' }, h1c: { fontSize: 26, fontWeight: '700', textAlign: 'center', marginVertical: 8 },
  pill: { paddingHorizontal: 14, height: 38, justifyContent: 'center' }, pillT: { fontWeight: '600' },
  chip: { paddingHorizontal: 14, paddingVertical: 7 }, chipT: { fontSize: 12, fontWeight: '500' },
  cardT: { fontWeight: '600', fontSize: 16, color: '#111' },
  input: { backgroundColor: 'rgba(255,255,255,0.65)', borderRadius: 14, padding: 12, fontSize: 14, color: '#111' },
  btn: { backgroundColor: '#111', borderRadius: 14, padding: 13, alignItems: 'center' }, btnT: { color: '#fff', fontWeight: '600' },
  err: { color: '#b3261e', fontSize: 12 },
  play: { position: 'absolute', right: 16, bottom: 16, width: 44, height: 44, borderRadius: 22, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  emoji: { width: 52, height: 52, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.6)', alignItems: 'center', justifyContent: 'center' },
  rowT: { fontWeight: '600', fontSize: 14, color: '#111' }, mut: { color: '#55556a', fontSize: 12 },
  quiz: { flex: 1, padding: 22 }, link: { fontSize: 14, color: '#111' },
  timer: { alignSelf: 'center', paddingHorizontal: 14, paddingVertical: 5, marginTop: 8 },
  qh: { fontSize: 20, fontWeight: '600', textAlign: 'center', marginTop: 12 }, qt: { fontSize: 16, textAlign: 'center', marginBottom: 16 },
  opts: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, optT: { fontSize: 13, fontWeight: '500' },
  why: { fontSize: 12, color: '#55556a', marginTop: 12, minHeight: 34, textAlign: 'center' },
  next: { marginTop: 'auto', backgroundColor: '#111', borderRadius: 24, padding: 15, alignItems: 'center' },
  bar: { position: 'absolute', bottom: 24, left: 24, right: 24 },
  barIn: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 10 },
  cb: { width: 50, height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.45)' },
  cbOn: { backgroundColor: '#111' }, cbT: { fontSize: 20 },
  aiSw: { flexDirection: 'row', alignItems: 'center', gap: 4 }, aiL: { fontWeight: '700', fontSize: 14 },
  panel: { position: 'absolute', bottom: 108, left: 24, right: 24 },
  sw: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 2 },
});
