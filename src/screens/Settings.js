import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ALL_CATS } from '../data';
import { LANGS } from '../i18n';
import { Logo } from '../scene';
import { Button, Glass, GLASS_DEFAULTS, Slider, Tap, Toggle, useStyles } from '../ui';
import { THEMES, useTheme } from '../theme';

export default function Settings({ tr, names, prefs, set }) {
  const C = useTheme();
  const t = useStyles();
  const [dragging, setDragging] = useState(false);
  const chip = (key, label, on, press) => (
    <Tap key={key} onPress={press} selected={on}>
      <Glass radius={18} color={on ? C.accent : undefined}><Text style={[t.row, { paddingHorizontal: 14, paddingVertical: 8 }, on && { color: C.white }]}>{label}</Text></Glass>
    </Tap>
  );
  const toggle = (label, value, change) => (
    <View style={[t.between, { paddingVertical: 8 }]}>
      <Text style={[t.row, { flex: 1 }]}>{label}</Text>
      <Toggle label={label} value={value} onChange={change} />
    </View>
  );
  const slider = key => ({
    value: prefs.glass[key],
    onChange: v => { setDragging(true); set({ glass: { ...prefs.glass, [key]: Math.round(v * 100) / 100 } }); },
  });
  const glass = patch => set({ glass: { ...prefs.glass, ...patch } });

  return (
    <ScrollView contentContainerStyle={t.page} scrollEnabled={!dragging} onTouchEnd={() => setDragging(false)}>
      <Text style={t.h1}>{tr('appearance')}</Text>
      <Text style={t.section}>{tr('theme')}</Text>
      <View style={t.wrap}>{Object.values(THEMES).map(x => chip(x.id, x.name, prefs.theme === x.id, () => set({ theme: x.id })))}</View>
      <Glass style={{ padding: 16 }}>
        {toggle(tr('liquid'), prefs.glass.liquid, v => glass({ liquid: v }))}
        {toggle(tr('perf'), prefs.glass.performance, v => glass({ performance: v }))}
        {toggle(tr('sound'), prefs.sound, v => set({ sound: v }))}
      </Glass>
      {prefs.glass.liquid && (
        <Glass style={{ padding: 16 }}>
          {!prefs.glass.performance && <Slider label={tr('blur')} {...slider('blur')} />}
          <Slider label={tr('tintL')} {...slider('tint')} />
          <Slider label={tr('refraction')} {...slider('refraction')} />
          <Button ghost title={tr('resetGlass')} onPress={() => set({ glass: GLASS_DEFAULTS })} />
        </Glass>
      )}
      <Text style={t.section}>{tr('language')}</Text>
      <View style={t.wrap}>{LANGS.map(l => chip(l.code, l.label, prefs.lang === l.code, () => set({ lang: l.code })))}</View>
      <Text style={t.section}>{tr('audience')}</Text>
      <View style={t.wrap}>{['kid', 'adult'].map(a => chip(a, tr(a), prefs.aud === a, () => set({ aud: a })))}</View>
      <Text style={t.section}>AI</Text>
      <Glass style={{ padding: 16 }}>
        {toggle(tr('aiSwitch'), prefs.aiOn, v => set({ aiOn: v }))}
        <Text style={t.mut}>{tr('privacy')}</Text>
      </Glass>
      <Text style={t.section}>{tr('keep')}</Text>
      <Glass style={{ padding: 16 }}>
        <Text style={t.mut}>{tr('keepHelp')}</Text>
        {ALL_CATS.map(c => (
          <View key={c}>
            {toggle(names.cat(c), prefs.cats.includes(c), () => {
              const cats = prefs.cats.includes(c) ? prefs.cats.filter(x => x !== c) : [...prefs.cats, c];
              if (cats.length) set({ cats });
            })}
          </View>
        ))}
      </Glass>
      <Glass style={{ padding: 20, alignItems: 'center', gap: 4 }}>
        <Logo size={96} />
        <Text style={t.mut}>Five-Minute Curiosity</Text>
        <Text style={t.h2}>{tr('madeBy')}</Text>
        <Text style={t.row}>{tr('ideaBy')}</Text>
      </Glass>
    </ScrollView>
  );
}
