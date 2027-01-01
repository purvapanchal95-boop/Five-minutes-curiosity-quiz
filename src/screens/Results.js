import React from 'react';
import { ScrollView, Share, Text } from 'react-native';
import { Button, Glass, Tap, useStyles } from '../ui';
import { useTheme } from '../theme';

export default function Results({ tr, result, streak, aiOn, onAgain, onNew, onHome, onExplain, notice }) {
  const C = useTheme();
  const t = useStyles();
  const { quiz, answers, score } = result;
  const total = quiz.qs.length;
  const line = tr('result').replace('{a}', score).replace('{b}', total);
  return (
    <ScrollView contentContainerStyle={[t.page, { paddingBottom: 40 }]}>
      <Text style={{ fontSize: 80, textAlign: 'center' }}>{score === total ? '🏆' : '🎉'}</Text>
      <Text style={[t.h1, { textAlign: 'center' }]}>{line}</Text>
      <Text style={[t.mut, { textAlign: 'center' }]}>{tr(streak === 1 ? 'streak1' : 'streakN').replace('{n}', streak)}</Text>
      {!!notice && <Glass><Text style={[t.body, { padding: 14 }]}>{notice}</Text></Glass>}
      <Button title={tr('again')} onPress={onAgain} />
      {aiOn && <Button title={'✨ ' + tr('newQuiz')} onPress={onNew} />}
      <Button ghost title={tr('share')} onPress={() => Share.share({ message: `Five-Minute Curiosity · ${quiz.name}: ${line}` }).catch(() => {})} />
      <Button ghost title={tr('home')} onPress={onHome} />
      <Text style={t.section}>{tr('review')}</Text>
      {quiz.qs.map((q, i) => {
        const right = answers[i] === q.answer;
        return (
          <Glass key={i} radius={20} style={{ padding: 14, gap: 6 }}>
            <Text style={t.row}>{i + 1}. {q.q}</Text>
            {!right && <Text style={[t.body, { color: C.bad }]}>✗ {answers[i] === undefined ? tr('noAnswer') : q.options[answers[i]]}</Text>}
            <Text style={[t.body, { color: C.good }]}>✓ {q.options[q.answer]}</Text>
            {!!q.why && <Text style={t.mut}>{q.why}</Text>}
            {aiOn && <Tap onPress={() => onExplain(q)}><Text style={[t.mut, { color: C.link }]}>✨ {tr('askWhy')}</Text></Tap>}
          </Glass>
        );
      })}
    </ScrollView>
  );
}
