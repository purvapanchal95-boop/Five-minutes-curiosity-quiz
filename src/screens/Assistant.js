import React, { useRef, useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import { Button, Glass, Tap, useStyles } from '../ui';
import { useTheme } from '../theme';

export default function Assistant({ tr, messages, busy, onSend, onQuiz, onStart }) {
  const C = useTheme();
  const t = useStyles();
  const [input, setInput] = useState('');
  const list = useRef(null);
  const submit = action => {
    const text = input.trim();
    if (!text || busy) return;
    setInput('');
    action(text);
  };
  return (
    <View style={{ flex: 1, paddingBottom: 92 }}>
      <Text style={[t.h1, { paddingHorizontal: 20, paddingTop: 20 }]}>✨ {tr('tabAi')}</Text>
      <ScrollView ref={list} style={{ flex: 1 }} contentContainerStyle={{ padding: 20, gap: 10 }} keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => list.current?.scrollToEnd({ animated: true })}>
        {messages.length === 0 && (
          <>
            <Text style={t.mut}>{tr('aiHint')}</Text>
            {['sug1', 'sug2', 'sug3'].map(k => (
              <Tap key={k} onPress={() => !busy && onSend(tr(k))}>
                <Glass radius={18}><Text style={[t.body, { padding: 14 }]}>{tr(k)}</Text></Glass>
              </Tap>
            ))}
          </>
        )}
        {messages.map((m, i) => (
          <View key={i} style={{ alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '88%', gap: 6 }}>
            <Glass radius={20} color={m.role === 'user' ? C.accent : undefined}>
              <Text selectable style={[t.body, { paddingHorizontal: 14, paddingVertical: 10 }, m.role === 'user' && { color: C.white }, m.error && { color: C.bad }]}>{m.content}</Text>
            </Glass>
            {m.quiz && <Button title={tr('start')} onPress={() => onStart(m.quiz)} />}
          </View>
        ))}
        {busy && <Text style={t.mut}>{tr('thinking')}</Text>}
        <Text style={[t.mut, { fontSize: 11 }]}>{tr('privacy')}</Text>
      </ScrollView>
      <View style={{ flexDirection: 'row', gap: 8, paddingHorizontal: 16, alignItems: 'center' }}>
        <TextInput value={input} onChangeText={setInput} placeholder={tr('aiPh')} placeholderTextColor={C.mut}
          style={t.input} returnKeyType="send" onSubmitEditing={() => submit(onSend)} submitBehavior="submit" maxLength={400} />
        <Tap label={tr('quizBtn')} onPress={() => submit(onQuiz)}><Glass radius={22}><Text style={[t.row, { padding: 12 }]}>{tr('quizBtn')}</Text></Glass></Tap>
        <Tap label={tr('send')} onPress={() => submit(onSend)}><Glass radius={22} color={C.buttons[0]}><Text style={[t.row, { padding: 12, color: C.white }]}>➤</Text></Glass></Tap>
      </View>
    </View>
  );
}
