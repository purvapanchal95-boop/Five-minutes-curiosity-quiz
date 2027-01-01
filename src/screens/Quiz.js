import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Art from '../Art';
import { Button, Glass, H, Tap, useStyles } from '../ui';
import { useTheme } from '../theme';

const SECONDS = 300;
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Counts from a fixed deadline, so time spent in another app still counts. */
function Countdown({ label, onEnd }) {
  const C = useTheme();
  const t = useStyles();
  const [left, setLeft] = useState(SECONDS);
  const end = useRef(onEnd);
  end.current = onEnd;
  useEffect(() => {
    const deadline = Date.now() + SECONDS * 1000;
    const id = setInterval(() => {
      const s = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setLeft(s);
      if (s === 0) { clearInterval(id); end.current(); }
    }, 250);
    return () => clearInterval(id);
  }, []);
  return <Glass radius={18}><Text style={[t.row, { paddingHorizontal: 14, paddingVertical: 8, color: left <= 30 ? C.bad : C.ink }]}>{label} {fmt(left)}</Text></Glass>;
}

export default function Quiz({ tr, quiz, onBack, onFinish }) {
  const C = useTheme();
  const t = useStyles();
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState([]);
  const scroll = useRef(null);
  useEffect(() => { scroll.current?.scrollTo({ y: 0, animated: false }); }, [i]);
  const picked = answers[i];
  const q = quiz.qs[i];
  const last = i === quiz.qs.length - 1;

  const pick = k => {
    if (picked !== undefined) return;
    (k === q.answer ? H.good : H.bad)();
    const next = [...answers];
    next[i] = k;
    setAnswers(next);
  };

  return (
    <ScrollView ref={scroll} contentContainerStyle={[t.page, { flexGrow: 1, paddingBottom: 30 }]}>
      <View style={t.between}>
        <Tap onPress={onBack}><Text style={t.row}>{tr('back')}</Text></Tap>
        <Text style={t.mut}>{i + 1} / {quiz.qs.length}</Text>
      </View>
      <View style={{ alignItems: 'center', gap: 10 }}>
        <Countdown label={tr('time')} onEnd={() => onFinish(answers)} />
        <Art name={quiz.art} size={120} />
        <Text style={t.mut}>{tr('choose')}</Text>
      </View>
      <Glass style={{ padding: 18 }}><Text style={[t.h2, { textAlign: 'center' }]}>{q.q}</Text></Glass>
      {q.options.map((o, k) => {
        const color = picked === undefined ? undefined : k === q.answer ? C.right : k === picked ? C.wrong : undefined;
        return (
          <Tap key={k} haptic={false} onPress={() => pick(k)} selected={picked === k}>
            <Glass radius={22} color={color}><Text style={[t.row, { padding: 16 }]}>{o}</Text></Glass>
          </Tap>
        );
      })}
      {picked !== undefined && <Text style={[t.body, { textAlign: 'center' }]}>{(picked === q.answer ? tr('right') : tr('wrong')) + q.why}</Text>}
      <Button style={{ marginTop: 'auto' }} disabled={picked === undefined} title={last ? tr('see') : tr('next')}
        onPress={() => (last ? onFinish(answers) : setI(i + 1))} />
    </ScrollView>
  );
}
