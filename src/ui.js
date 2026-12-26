import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, PanResponder, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { Logo, MARK, MARK_PLACE } from './scene';
import { C } from './theme';

export const GLASS_DEFAULTS = { liquid: true, performance: true, blur: 0.5, tint: 0.5, refraction: 0.7 };
export const GlassContext = createContext({ ...GLASS_DEFAULTS, target: null });

const quiet = p => p.catch(() => {});
export const H = {
  tap: () => quiet(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  good: () => quiet(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  bad: () => quiet(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)),
};

/**
 * A glass surface. `floating` surfaces blur what is behind them; cards in the page only
 * tint it, which keeps scrolling smooth and avoids a blur that samples itself.
 */
export function Glass({ children, style, radius = 24, floating, color }) {
  const g = useContext(GlassContext);
  // Without live blur a floating surface must be nearly opaque, or the page behind shows through its text.
  const tint = floating && g.performance ? 0.86 + g.tint * 0.12 : 0.42 + g.tint * 0.4;
  const fill = color || (g.liquid ? `rgba(255,255,255,${tint})` : C.solid);
  const shine = g.liquid ? g.refraction : 0;
  return (
    <View style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
      {floating && g.liquid && !g.performance && (
        <BlurView
          style={StyleSheet.absoluteFill}
          tint="light"
          intensity={10 + g.blur * 80}
          blurTarget={g.target}
          blurMethod="dimezisBlurViewSdk31Plus"
        />
      )}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: fill }]} />
      {shine > 0 && (
        <LinearGradient
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          colors={[`rgba(255,255,255,${shine * 0.7})`, 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', `rgba(255,255,255,${shine * 0.35})`]}
          locations={[0, 0.3, 0.75, 1]}
        />
      )}
      {children}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, {
        borderRadius: radius, borderWidth: 1.5, borderColor: `rgba(255,255,255,${0.6 + shine * 0.4})`,
      }]} />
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
  return (
    <Tap onPress={onPress} disabled={disabled} style={[style, disabled && { opacity: 0.4 }]}>
      {ghost ? (
        <Glass radius={26}><Text style={[t.btn, { color: C.ink }]}>{title}</Text></Glass>
      ) : (
        <LinearGradient colors={[C.coral, C.orange]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={{ borderRadius: 26 }}>
          <Text style={t.btn}>{title}</Text>
        </LinearGradient>
      )}
    </Tap>
  );
}

export function Toggle({ value, onChange, label }) {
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
          <LinearGradient colors={['#FB7185', '#FB923C']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[t.fill, { width: `${pct}%` }]} />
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

const AnimatedPath = Animated.createAnimatedComponent(Path);
const LENGTH = 640;

/** Opening animation: the logo pops in, its question mark draws itself, then the name appears. A tap skips it. */
export function Intro({ madeBy, onFinished }) {
  const draw = useRef(new Animated.Value(0)).current;
  const name = useRef(new Animated.Value(0)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const pop = useRef(new Animated.Value(0)).current;
  const [dot, setDot] = useState(false);
  const done = useRef(onFinished);
  done.current = onFinished;

  useEffect(() => {
    let run, timer, live = true;
    AccessibilityInfo.isReduceMotionEnabled().then(reduce => {
      if (!live) return;
      if (reduce) { draw.setValue(1); name.setValue(1); pop.setValue(1); setDot(true); timer = setTimeout(() => done.current(), 1200); return; }
      const step = (v, toValue, duration) => Animated.timing(v, { toValue, duration, easing: Easing.inOut(Easing.cubic), useNativeDriver: false });
      timer = setTimeout(() => setDot(true), 1200);
      const bounce = Animated.spring(pop, { toValue: 1, friction: 5, useNativeDriver: false });
      run = Animated.sequence([bounce, step(draw, 1, 700), step(name, 1, 300), Animated.delay(600), step(fade, 0, 250)]);
      run.start(({ finished }) => finished && done.current());
    });
    return () => { live = false; run?.stop(); clearTimeout(timer); };
  }, []);

  const offset = draw.interpolate({ inputRange: [0, 1], outputRange: [LENGTH, 0] });
  const stroke = { d: MARK, fill: 'none', strokeWidth: 96, strokeLinecap: 'round', strokeDasharray: `${LENGTH} ${LENGTH}`, strokeDashoffset: offset };
  return (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: fade, zIndex: 10 }]}>
      <Pressable style={{ flex: 1 }} onPress={() => done.current()} accessibilityLabel="Skip">
        <LinearGradient colors={[C.sky, '#FFE9F3']} style={t.intro}>
          <Animated.View style={{ transform: [{ scale: pop }] }}>
            <Logo size={220} mark={false} />
            <Svg width={220} height={220} viewBox="0 0 1024 1024" style={StyleSheet.absoluteFill}>
              <G transform={MARK_PLACE}>
                <AnimatedPath {...stroke} stroke="#fff" />
                {dot && <Circle cx={512} cy={724} r={58} fill="#fff" />}
              </G>
            </Svg>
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

export const t = StyleSheet.create({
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
  input: { flex: 1, minWidth: 0, backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 22, paddingHorizontal: 16, paddingVertical: 12, color: C.ink, fontSize: 15 },
  track: { width: 52, height: 30, borderRadius: 15, backgroundColor: 'rgba(23,37,84,0.25)', padding: 3, justifyContent: 'center' },
  knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#fff', alignSelf: 'flex-start' },
  hit: { height: 34, justifyContent: 'center', marginTop: 4 },
  rail: { height: 6, borderRadius: 3, backgroundColor: 'rgba(23,37,84,0.18)', overflow: 'hidden' },
  fill: { height: 6 },
  thumb: { position: 'absolute', width: 22, height: 22, marginLeft: -11, borderRadius: 11, backgroundColor: '#fff', borderWidth: 3, borderColor: C.coral },
  bar: { position: 'absolute', left: 20, right: 20, bottom: 16 },
  barIn: { flexDirection: 'row', padding: 8, gap: 4 },
  tab: { alignItems: 'center', paddingVertical: 7, borderRadius: 24, gap: 2 },
  tabT: { color: C.ink, fontSize: 10, fontWeight: '600' },
  intro: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  brand: { color: C.ink, fontSize: 28, fontWeight: '700', marginTop: 20 },
  credit: { color: C.ink, fontSize: 15, marginTop: 8 },
});
