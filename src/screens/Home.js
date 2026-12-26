import React, { useState } from 'react';
import { ScrollView, Text, TextInput, View } from 'react-native';
import Art from '../Art';
import { COURSES } from '../data';
import { Mascot } from '../scene';
import { C } from '../theme';
import { Button, Glass, Tap, t } from '../ui';

export default function Home({ tr, names, streak, cats, aiOn, notice, onTopic, onSurprise, onDaily, onCourse }) {
  const [topic, setTopic] = useState('');
  const go = () => topic.trim() && onTopic(topic.trim());
  return (
    <ScrollView contentContainerStyle={t.page} keyboardShouldPersistTaps="handled">
      <View style={t.between}>
        <Text style={t.h1}>{tr('courses')}</Text>
        <Glass radius={20}><Text style={[t.row, { padding: 10 }]}>🔥 {streak}</Text></Glass>
      </View>
      {!!notice && <Glass radius={16}><Text style={[t.body, { padding: 14 }]}>{notice}</Text></Glass>}
      <Glass style={{ padding: 18 }}>
        <View style={{ alignItems: 'center' }}><Mascot size={120} /></View>
        <Text style={t.h2}>{tr('daily')}</Text>
        <Text style={[t.mut, { marginBottom: 14 }]}>{tr('dailySub')}</Text>
        <Button title={'▶  ' + tr('daily')} onPress={onDaily} />
      </Glass>
      {aiOn && (
        <Glass style={{ padding: 16, gap: 10 }}>
          <Text style={t.h2}>✨ {tr('quizAny')}</Text>
          <View style={{ flexDirection: 'row' }}>
            <TextInput value={topic} onChangeText={setTopic} placeholder={tr('ph')} placeholderTextColor={C.mut}
              style={t.input} returnKeyType="go" onSubmitEditing={go} maxLength={80} />
          </View>
          <Button title={tr('gen')} onPress={go} disabled={!topic.trim()} />
        </Glass>
      )}
      <Button ghost title={'🎲  ' + tr('surprise')} onPress={onSurprise} />
      {COURSES.filter(c => cats.includes(c.cat)).map(c => (
        <Tap key={c.id} onPress={() => onCourse(c)}>
          <Glass radius={22}>
            <View style={[t.between, { padding: 12 }]}>
              <Art name={c.art} size={52} />
              <View style={{ flex: 1 }}>
                <Text style={t.row}>{names.course(c)[0]}</Text>
                <Text style={t.mut}>{names.course(c)[1]}</Text>
              </View>
              <Text style={t.mut}>{tr('min')}</Text>
            </View>
          </Glass>
        </Tap>
      ))}
    </ScrollView>
  );
}
