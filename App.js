import React, { useEffect, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, StyleSheet, ActivityIndicator, Switch } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSES, ALL_CATS } from './src/data';
import { generateQuiz } from './src/ai';

const fmt = t => `0${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
const pickRandom = a => a[Math.floor(Math.random() * a.length)];

// Liquid glass surface: blur + translucent tint + bright rim + top highlight
function Glass({ style, children, intensity = 45, radius = 24, tint = 'rgba(255,255,255,0.28)' }) {
  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.75)' }, style]}>
      <BlurView intensity={intensity} tint="light" style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: tint }]} />
      <LinearGradient colors={['rgba(255,255,255,0.55)', 'rgba(255,255,255,0)']} style={[StyleSheet.absoluteFill, { height: '55%' }]} />
      {children}
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [course, setCourse] = useState(null);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [time, setTime] = useState(300);
  const [streak, setStreak] = useState(0);
  const [apiKey, setApiKey] = useState('');
  const [aiOn, setAiOn] = useState(true);
  const [cats, setCats] = useState(ALL_CATS.slice(0, 4));
  const [panel, setPanel] = useState(false);
  const [topic, setTopic] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    AsyncStorage.multiGet(['apiKey', 'streak', 'aiOn', 'cats']).then(r => {
      setApiKey(r[0][1] || ''); setStreak(+r[1][1] || 0);
      if (r[2][1] !== null) setAiOn(r[2][1] === '1');
      if (r[3][1]) setCats(JSON.parse(r[3][1]));
    });
  }, []);
  const toggleAi = v => { setAiOn(v); AsyncStorage.setItem('aiOn', v ? '1' : '0'); };
  const toggleCat = c => {
    const n = cats.includes(c) ? cats.filter(x => x !== c) : [...cats, c];
    if (!n.length) return;
    setCats(n); AsyncStorage.setItem('cats', JSON.stringify(n));
  };

  const finish = async () => {
    clearInterval(timer.current);
    const today = new Date().toDateString();
    if ((await AsyncStorage.getItem('lastDay')) !== today) {
      const next = streak + 1; setStreak(next);
      await AsyncStorage.multiSet([['lastDay', today], ['streak', String(next)]]);
    }
    setScreen('done');
  };
  const begin = c => {
    setPanel(false); setCourse(c); setI(0); setScore(0); setPicked(null); setTime(300); setScreen('quiz');
    clearInterval(timer.current);
    timer.current = setInterval(() => setTime(t => t - 1), 1000);
  };
  useEffect(() => { if (screen === 'quiz' && time <= 0) finish(); }, [time]);

  const runAi = async t => {
    setError('');
    if (!t.trim()) return;
    if (!apiKey) { setError('Add your free Gemini key in Settings first.'); setScreen('home'); return; }
    setBusy(true);
    try { begin({ id: 'ai', emoji: '✨', name: t, qs: await generateQuiz(t, apiKey) }); }
    catch (e) { setError(e.message); setScreen('home'); }
    setBusy(false);
  };
  // Controller "surprise" button: AI on = AI quiz from a kept category; AI off = offline sample
  const surprise = () => {
    const pool = COURSES.filter(c => cats.includes(c.cat));
    if (aiOn && apiKey) return runAi(pickRandom(cats));
    if (aiOn && !apiKey) { setError('Add your free Gemini key in Settings to use AI.'); setScreen('home'); return; }
    begin(pickRandom(pool.length ? pool : COURSES));
  };

  const pick = k => { if (picked !== null) return; setPicked(k); if (k === course.qs[i].answer) setScore(s => s + 1); };
  const next = () => { if (i >= course.qs.length - 1) return finish(); setI(i + 1); setPicked(null); };

  const list = COURSES.filter(c => cats.includes(c.cat));
  const daily = pickRandom(list.length ? list : COURSES);

  let body;
  if (screen === 'home') body = (
    <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140, gap: 14 }} showsVerticalScrollIndicator={false}>
      <View style={s.top}>
        <Text style={s.h1}>Courses</Text>
        <TouchableOpacity onPress={() => setScreen('settings')}><Glass radius={20} style={s.pill}><Text style={s.pillT}>🔥 {streak}</Text></Glass></TouchableOpacity>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {cats.map(c => <Glass key={c} radius={18} style={s.chip}><Text style={s.chipT}>{c}</Text></Glass>)}
      </ScrollView>
      {aiOn && (
        <Glass style={{ padding: 16, gap: 10 }}>
          <Text style={s.cardT}>✨ Quiz me on anything</Text>
          <TextInput value={topic} onChangeText={setTopic} placeholder="e.g. Volcanoes, Roman Empire" placeholderTextColor="#6b6b78" style={s.input} onSubmitEditing={() => runAi(topic)} />
          <TouchableOpacity style={s.btn} onPress={() => runAi(topic)} disabled={busy}>{busy ? <ActivityIndicator color="#fff" /> : <Text style={s.btnT}>Generate quiz</Text>}</TouchableOpacity>
        </Glass>)}
      {!!error && <Text style={s.err}>{error}</Text>}
      <Glass style={{ padding: 18 }} tint="rgba(255,236,170,0.4)">
        <Text style={{ fontSize: 80, textAlign: 'center' }}>🦒</Text>
        <Text style={s.cardT}>Daily Quiz</Text><Text style={s.mut}>Your daily challenge is waiting!</Text>
        <TouchableOpacity style={s.play} onPress={() => begin(daily)}><Text style={{ color: '#fff' }}>▶</Text></TouchableOpacity>
      </Glass>
      {list.map(c => (
        <TouchableOpacity key={c.id} onPress={() => begin(c)}>
          <Glass radius={20} style={s.row}>
            <View style={s.emoji}><Text style={{ fontSize: 28 }}>{c.emoji}</Text></View>
            <View style={{ flex: 1 }}><Text style={s.rowT}>{c.name}</Text><Text style={s.mut}>{c.sub}</Text></View>
            <Text style={s.mut}>5 min</Text>
          </Glass>
        </TouchableOpacity>))}
    </ScrollView>);
  else if (screen === 'quiz') {
    const q = course.qs[i];
    body = (
      <View style={s.quiz}>
        <TouchableOpacity onPress={() => { clearInterval(timer.current); setScreen('home'); }}><Text style={s.link}>← Courses</Text></TouchableOpacity>
        <Glass radius={14} style={s.timer}><Text style={s.mut}>Time left: {fmt(Math.max(time, 0))}</Text></Glass>
        <Text style={s.qh}>Choose the correct answer</Text>
        <Text style={{ fontSize: 96, textAlign: 'center' }}>{course.emoji}</Text>
        <Text style={s.qt}>{q.q}</Text>
        <View style={s.opts}>
          {q.options.map((o, k) => {
            const tint = picked === null ? undefined : k === q.answer ? 'rgba(120,220,150,0.55)' : k === picked ? 'rgba(255,120,120,0.55)' : undefined;
            return <TouchableOpacity key={k} style={{ width: '48%' }} onPress={() => pick(k)}><Glass radius={22} tint={tint} style={{ padding: 14, alignItems: 'center' }}><Text style={s.optT}>{o}</Text></Glass></TouchableOpacity>;
          })}
        </View>
        <Text style={s.why}>{picked === null ? '' : (picked === q.answer ? 'Correct. ' : 'Not quite. ') + (q.why || '')}</Text>
        <TouchableOpacity style={[s.next, picked === null && { opacity: 0.35 }]} disabled={picked === null} onPress={next}>
          <Text style={s.btnT}>{i === course.qs.length - 1 ? 'See results' : 'Next'}</Text></TouchableOpacity>
      </View>);
  } else if (screen === 'done') body = (
    <View style={s.quiz}>
      <Text style={{ fontSize: 90, textAlign: 'center', marginTop: 40 }}>{score === course.qs.length ? '🏆' : '🎉'}</Text>
      <Text style={s.h1c}>{score} of {course.qs.length} correct</Text>
      <Text style={[s.mut, { textAlign: 'center' }]}>Streak: {streak} day{streak === 1 ? '' : 's'}</Text>
      <View style={{ height: 24 }} />
      {course.id !== 'ai' && <TouchableOpacity style={s.next} onPress={() => begin(course)}><Text style={s.btnT}>Play again</Text></TouchableOpacity>}
      <TouchableOpacity style={{ marginTop: 10 }} onPress={() => setScreen('home')}><Glass radius={24} style={{ padding: 15, alignItems: 'center' }}><Text style={[s.btnT, { color: '#111' }]}>Back to courses</Text></Glass></TouchableOpacity>
    </View>);
  else body = (
    <View style={s.quiz}>
      <TouchableOpacity onPress={() => setScreen('home')}><Text style={s.link}>← Back</Text></TouchableOpacity>
      <Text style={[s.h1, { marginTop: 16 }]}>Settings</Text>
      <Text style={[s.mut, { marginVertical: 10 }]}>Get a free key at aistudio.google.com/apikey. It is stored only on this phone.</Text>
      <TextInput value={apiKey} onChangeText={setApiKey} placeholder="Gemini API key" placeholderTextColor="#6b6b78" autoCapitalize="none" autoCorrect={false} secureTextEntry style={s.input} />
      <TouchableOpacity style={[s.btn, { marginTop: 12 }]} onPress={async () => { await AsyncStorage.setItem('apiKey', apiKey.trim()); setError(''); setScreen('home'); }}><Text style={s.btnT}>Save key</Text></TouchableOpacity>
    </View>);

  const showBar = screen === 'home';
  return (
    <SafeAreaProvider>
      <LinearGradient colors={['#ffe9a8', '#ffc6e0', '#b9d4ff']} style={{ flex: 1 }}>
        <View style={[s.blob, { top: 80, left: -60, backgroundColor: '#ff9ec7' }]} />
        <View style={[s.blob, { top: 380, right: -80, backgroundColor: '#8fb8ff' }]} />
        <View style={[s.blob, { bottom: 60, left: 20, backgroundColor: '#ffd36b', width: 160, height: 160 }]} />
        <SafeAreaView style={{ flex: 1 }}>
          <StatusBar style="dark" />
          {body}
          {showBar && panel && (
            <Glass style={s.panel} intensity={70}>
              <View style={{ padding: 16 }}>
                <Text style={s.cardT}>Categories to keep</Text>
                <Text style={[s.mut, { marginBottom: 8 }]}>Only these show in your list and get used by AI Surprise.</Text>
                {ALL_CATS.map(c => (
                  <View key={c} style={s.sw}><Text style={s.rowT}>{c}</Text>
                    <Switch value={cats.includes(c)} onValueChange={() => toggleCat(c)} trackColor={{ true: '#111', false: 'rgba(0,0,0,0.15)' }} thumbColor="#fff" /></View>))}
              </View>
            </Glass>)}
          {showBar && (
            <Glass style={s.bar} radius={36} intensity={60}>
              <View style={s.barIn}>
                <TouchableOpacity style={s.cb} onPress={() => setPanel(false)}><Text style={s.cbT}>🏠</Text></TouchableOpacity>
                <TouchableOpacity style={[s.cb, panel && s.cbOn]} onPress={() => setPanel(!panel)}><Text style={s.cbT}>🎛️</Text></TouchableOpacity>
                <View style={s.aiSw}><Text style={s.aiL}>AI</Text><Switch value={aiOn} onValueChange={toggleAi} trackColor={{ true: '#111', false: 'rgba(0,0,0,0.15)' }} thumbColor="#fff" /></View>
                <TouchableOpacity style={[s.cb, s.cbOn]} onPress={surprise}><Text style={[s.cbT, { color: '#fff' }]}>🎲</Text></TouchableOpacity>
              </View>
            </Glass>)}
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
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
