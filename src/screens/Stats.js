import React from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ALL_CATS } from '../data';
import { Button, Glass, useStyles } from '../ui';
import { useTheme } from '../theme';

export default function Stats({ tr, names, stats, streak, onReset }) {
  const C = useTheme();
  const t = useStyles();
  const tiles = [
    [tr('played'), stats.played],
    [tr('accuracy'), stats.total ? Math.round((100 * stats.correct) / stats.total) + '%' : '–'],
    [tr('streakL'), streak],
  ];
  return (
    <ScrollView contentContainerStyle={t.page}>
      <Text style={t.h1}>{tr('tabStats')}</Text>
      {tiles.map(([label, value]) => (
        <Glass key={label} style={{ padding: 18 }}>
          <View style={t.between}><Text style={t.row}>{label}</Text><Text style={t.h1}>{value}</Text></View>
        </Glass>
      ))}
      <Text style={t.section}>{tr('best')}</Text>
      <Glass style={{ padding: 16, gap: 12 }}>
        {ALL_CATS.map(c => (
          <View key={c} style={t.between}>
            <Text style={t.row}>{names.cat(c)}</Text>
            <Text style={t.mut}>{stats.best[c] === undefined ? '–' : stats.best[c] + '%'}</Text>
          </View>
        ))}
      </Glass>
      <Button ghost title={tr('reset')} onPress={onReset} />
    </ScrollView>
  );
}
