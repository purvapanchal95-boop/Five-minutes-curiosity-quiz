import React, { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, PanResponder, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Svg, { Defs, LinearGradient as SvgGradient, Path, Rect, Stop } from 'react-native-svg';
import { Logo } from './scene';
import { useTheme } from './theme';
import { play, preload } from './sound';

export const GLASS_DEFAULTS = { liquid: true, performance: Platform.OS === 'android' && Platform.Version < 31, blur: 0.5, tint: 0.5, refraction: 0.7 };
export const GlassContext = createContext({ ...GLASS_DEFAULTS, target: null });

const quiet = p => p.catch(() => {});
const buzz = type => quiet(Haptics.notificationAsync(Haptics.NotificationFeedbackType[type]));
export const H = {
  tap: () => { play('tap'); quiet(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)); },
  good: () => { play('good'); buzz('Success'); },
  bad: () => { play('bad'); buzz('Error'); },
  win: () => { play('win'); buzz('Success'); },
};

/** The bright edge of a glass lens: strongest top-left, catching again bottom-right. */
function Rim({ w, h, radius, shine }) {
  const id = useId().replace(/:/g, '');
  const ring = (inset, width, opacity) => (
    <Rect x={inset} y={inset} width={w - inset * 2} height={h - inset * 2} rx={Math.max(0, radius - inset)}
      fill="none" stroke={`url(#${id})`} strokeWidth={width} strokeOpacity={opacity} />
  );
  return (
    <Svg pointerEvents="none" width={w} height={h} style={{ position: 'absolute', left: 0, top: 0 }}>
      <Defs>
        <SvgGradient id={id} x1="0" y1="0" x2={w} y2={h} gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor="#fff" stopOpacity="1" />
          <Stop offset="0.28" stopColor="#fff" stopOpacity="0.28" />
          <Stop offset="0.62" stopColor="#fff" stopOpacity="0.1" />
          <Stop offset="1" stopColor="#fff" stopOpacity="0.8" />
        </SvgGradient>
      </Defs>
      {ring(0.75, 1.5, 0.45 + shine * 0.55)}
      {shine > 0 && ring(4, 6, shine * 0.16)}
    </Svg>
  );
}

/**
 * A liquid glass surface: tint, a glossy top, a diagonal sheen and a lit rim.
 * `floating` surfaces also blur what is behind them; cards in the page do not,
 * which keeps scrolling smooth and avoids a blur that samples itself.
 */
export function Glass({ children, style, radius = 28, floating, color }) {
  const C = useTheme();
  const g = useContext(GlassContext);
  const [size, setSize] = useState(null);
  const blurred = floating && g.liquid && !g.performance;
  const shine = g.liquid ? g.refraction : 0;
  let tint = C.dark ? 0.05 + g.tint * 0.16 : 0.34 + g.tint * 0.42;
  let base = `rgba(255,255,255,${tint})`;
  // A floating bar needs a denser body so the page behind never competes with its labels.
  if (floating) base = `rgba(${C.bar},${blurred ? 0.3 + g.tint * 0.4 : 0.9 + g.tint * 0.08})`;
  const fill = color || (g.liquid ? base : C.solid);
  const r = size ? Math.min(radius, size.h / 2) : radius;
  return (
    <View
      style={[{ borderRadius: r, overflow: 'hidden' }, style]}
      onLayout={e => {
        const w = Math.round(e.nativeEvent.layout.width), h = Math.round(e.nativeEvent.layout.height);
        if (!size || size.w !== w || size.h !== h) setSize({ w, h });
      }}
    >
      {blurred && (
        <BlurView style={StyleSheet.absoluteFill} tint={C.dark ? 'dark' : 'light'} intensity={10 + g.blur * 80}
          blurTarget={g.target} blurMethod="dimezisBlurViewSdk31Plus" />
      )}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: fill }]} />
      {shine > 0 && (
        <>
          <LinearGradient pointerEvents="none" style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
            colors={[`rgba(255,255,255,${shine * (C.dark ? 0.2 : 0.55)})`, 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', `rgba(255,255,255,${shine * (C.dark ? 0.1 : 0.3)})`]}
            locations={[0, 0.38, 0.72, 1]} />
          <LinearGradient pointerEvents="none" style={{ position: 'absolute', left: 6, right: 6, top: 2, height: '38%', borderRadius: r }}
            colors={[`rgba(255,255,255,${shine * (C.dark ? 0.16 : 0.45)})`, 'rgba(255,255,255,0)']} />
        </>
      )}
      {children}
      {size && g.liquid && <Rim w={size.w} h={size.h} radius={r} shine={shine} />}
    </View>
  );
}

export function Tap({ children, style, onPress, disabled, label, selected, haptic = true }) {
  const scale = useRef(new Animated.Value(1)).current;
  const to = v => Animated.spring(scale, { toValue: v, useNativeDriver: Platform.OS !== 'web', speed: 40 }).start();
  return (
    <Pressable
      accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled: !!disabled, selected: !!selected }}
      disabled={disabled} onPressIn={() => to(0.96)} onPressOut={() => to(1)}
      onPress={() => { if (haptic) H.tap(); onPress?.(); }}
      style={style}
    >
      <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>
    </Pressable>
  );
}

export function Button({ title, onPress, disabled, ghost, style }) {
  const C = useTheme();
  const t = useStyles();
  return (
    <Tap onPress={onPress} disabled={disabled} style={[style, disabled && { opacity: 0.4 }]}>
      {ghost ? (
        <Glass radius={30}><Text style={[t.btn, { color: C.ink }]}>{title}</Text></Glass>
      ) : (
        <LinearGradient colors={C.buttons} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.4)' }}>
          <Text style={[t.btn, { color: '#fff' }]}>{title}</Text>
        </LinearGradient>
      )}
    </Tap>
  );
}

export function Toggle({ value, onChange, label }) {
  const C = useTheme();
  const t = useStyles();
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value }}
      onPress={() => { H.tap(); onChange(!value); }} hitSlop={8}>
      <View style={[t.track, value && { backgroundColor: '#22C55E' }]}>
        <View style={[t.knob, value && { alignSelf: 'flex-end' }]} />
      </View>
    </Pressable>
  );
}

export function Slider({ label, value, onChange }) {
  const C = useTheme();
  const t = useStyles();
  const width = useRef(1);
  const start = useRef(0);
  const set = useRef(onChange);
  set.current = onChange;
  const clamp = v => Math.min(1, Math.max(0, v));
  const pan = useRef(PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderTerminationRequest: () => false,
    onPanResponderGrant: e => { start.current = clamp(e.nativeEvent.locationX / width.current); set.current(start.current); },
    onPanResponderMove: (_, g) => set.current(clamp(start.current + g.dx / width.current)),
  })).current;
  const pct = Math.round(value * 100);
  return (
    <View style={{ paddingVertical: 10 }} accessible accessibilityRole="adjustable" accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={e => onChange(clamp(value + (e.nativeEvent.actionName === 'increment' ? 0.1 : -0.1)))}>
      <View style={t.between}><Text style={t.row}>✦ {label}</Text><Text style={t.mut}>{pct}%</Text></View>
      <View {...pan.panHandlers} style={t.hit} onLayout={e => { width.current = e.nativeEvent.layout.width; }}>
        <View pointerEvents="none" style={t.rail}>
          <LinearGradient colors={C.buttons} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[t.fill, { width: `${pct}%` }]} />
        </View>
        <View pointerEvents="none" style={[t.thumb, { left: `${pct}%` }]} />
      </View>
    </View>
  );
}

const ICONS = {
  home: 'M3 11.5 12 4l9 7.5M6 10v10h12V10',
  ai: 'M12 3c.8 5 3 7.2 8 8-5 .8-7.2 3-8 8-.8-5-3-7.2-8-8 5-.8 7.2-3 8-8Z',
  stats: 'M5 20V11M12 20V4M19 20v-6',
  settings: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 4v6M8 14v6',
};

/** The floating glass bar at the bottom. */
export function NavBar({ tabs, active, onSelect }) {
  const C = useTheme();
  const t = useStyles();
  return (
    <Glass floating radius={36} style={t.bar}>
      <View style={t.barIn}>
        {tabs.map(([id, label]) => (
          <Tap key={id} label={label} selected={active === id} onPress={() => onSelect(id)} style={{ flex: 1 }}>
            <View style={[t.tab, active === id && { backgroundColor: C.faint }]}>
              <Svg width={22} height={22} viewBox="0 0 24 24">
                <Path d={ICONS[id]} stroke={C.ink} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </Svg>
              <Text style={t.tabT} numberOfLines={1}>{label}</Text>
            </View>
          </Tap>
        ))}
      </View>
    </Glass>
  );
}

const NATIVE = Platform.OS !== 'web';

/** Opening animation: the bulb pops in, switches on, then the name appears. A tap skips it. */
export function Intro({ madeBy, onFinished }) {
  const C = useTheme();
  const t = useStyles();
  const pop = useRef(new Animated.Value(0)).current;
  const light = useRef(new Animated.Value(0)).current;
  const name = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const done = useRef(onFinished);
  done.current = onFinished;

  useEffect(() => {
    let run, timer, live = true;
    preload();
    const chime = setTimeout(() => play('intro'), 450);
    AccessibilityInfo.isReduceMotionEnabled().then(reduce => {
      if (!live) return;
      if (reduce) { pop.setValue(1); light.setValue(1); name.setValue(1); timer = setTimeout(() => done.current(), 1200); return; }
      const step = (v, toValue, duration) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.cubic), useNativeDriver: NATIVE });
      const bounce = Animated.spring(pop, { toValue: 1, friction: 5, useNativeDriver: NATIVE });
      run = Animated.sequence([bounce, step(light, 1, 350), step(name, 1, 300), Animated.delay(800), step(fade, 0, 250)]);
      run.start(({ finished }) => finished && done.current());
    });
    return () => { live = false; run?.stop(); clearTimeout(timer); clearTimeout(chime); };
  }, []);

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade, zIndex: 10 }]}>
      <Pressable style={{ flex: 1 }} onPress={() => done.current()} accessibilityLabel="Skip">
        <LinearGradient colors={C.dark ? [C.glows[0], C.bg] : [C.bg, '#FFE9F3']} style={t.intro}>
          <Animated.View style={{ transform: [{ scale: pop }] }}>
            <Logo size={220} lit={false} />
            <Animated.View style={[StyleSheet.absoluteFill, { opacity: light }]}><Logo size={220} /></Animated.View>
          </Animated.View>
          <Animated.View style={{ opacity: name, alignItems: 'center' }}>
            <Text style={t.brand}>Five-Minute Curiosity</Text>
            <Text style={t.credit}>{madeBy}</Text>
          </Animated.View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const makeStyles = C => StyleSheet.create({
  h1: { color: C.ink, fontSize: 30, fontWeight: '800' },
  h2: { color: C.ink, fontSize: 18, fontWeight: '700' },
  row: { color: C.ink, fontSize: 15, fontWeight: '600' },
  body: { color: C.ink, fontSize: 15, lineHeight: 22 },
  mut: { color: C.mut, fontSize: 13, lineHeight: 18 },
  section: { color: C.mut, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', marginTop: 8 },
  btn: { color: '#fff', fontWeight: '700', fontSize: 15, textAlign: 'center', paddingVertical: 15, paddingHorizontal: 20 },
  between: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  page: { padding: 20, paddingBottom: 130, gap: 14 },
  input: { flex: 1, minWidth: 0, backgroundColor: C.input, borderRadius: 22, paddingHorizontal: 16, paddingVertical: 12, color: C.ink, fontSize: 15 },
  track: { width: 52, height: 30, borderRadius: 15, backgroundColor: C.track, padding: 3, justifyContent: 'center' },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', alignSelf: 'flex-start' },
  hit: { height: 34, justifyContent: 'center', marginTop: 4 },
  rail: { height: 6, borderRadius: 3, backgroundColor: C.track, overflow: 'hidden' },
  fill: { height: 6 },
  thumb: { position: 'absolute', width: 22, height: 22, marginLeft: -11, borderRadius: 11, backgroundColor: '#fff', borderWidth: 3, borderColor: C.buttons[0] },
  bar: { position: 'absolute', left: 20, right: 20, bottom: 16 },
  barIn: { flexDirection: 'row', padding: 8, gap: 4 },
  tab: { alignItems: 'center', paddingVertical: 7, borderRadius: 24, gap: 2 },
  tabT: { color: C.ink, fontSize: 10, fontWeight: '600' },
  intro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  brand: { color: C.ink, fontSize: 28, fontWeight: '700', marginTop: 20 },
  credit: { color: C.ink, fontSize: 15, marginTop: 8 },
});

const cache = new Map();
export function stylesFor(C) {
  if (!cache.has(C.id)) cache.set(C.id, makeStyles(C));
  return cache.get(C.id);
}
export const useStyles = () => stylesFor(useTheme());
