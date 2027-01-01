// Original cartoon artwork for Five-Minute Curiosity.
import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';

const INK = '#172554';

const Cloud = ({ x, y, s = 1 }) => (
  <G transform={`translate(${x} ${y}) scale(${s})`} fill="#fff">
    <Circle cx="0" cy="0" r="22" /><Circle cx="28" cy="-12" r="30" /><Circle cx="60" cy="0" r="22" />
    <Rect x="0" y="0" width="60" height="22" />
  </G>
);
const Balloon = ({ x, y, color }) => (
  <G transform={`translate(${x} ${y})`}>
    <Path d="M0 28 q10 18 -2 34 t2 30" stroke="#64748B" strokeWidth="1.5" fill="none" />
    <Ellipse cx="0" cy="0" rx="22" ry="28" fill={color} /><Ellipse cx="-8" cy="-10" rx="5" ry="9" fill="#fff" opacity="0.6" />
  </G>
);
const Flower = ({ x, y, color }) => (
  <G transform={`translate(${x} ${y})`}>
    {[0, 72, 144, 216, 288].map(a => <Circle key={a} cx="0" cy="-8" r="6" fill={color} transform={`rotate(${a})`} />)}
    <Circle r="5" fill="#FDE047" />
  </G>
);

const spots = (n, seed = 7) => Array.from({ length: n }, () => {
  const next = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  return { x: next() * 390, y: next() * 844, r: next() };
});
const STARS = spots(70);
const BUBBLES = spots(16, 99);

const GlowScene = ({ theme }) => (
  <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
    <Defs>
      {[[40, 60, 360], [390, 330, 330], [60, 820, 390]].map(([x, y, r], i) => (
        <RadialGradient key={i} id={`glow-${theme.id}-${i}`} cx={x} cy={y} r={r} fx={x} fy={y} gradientUnits="userSpaceOnUse">
          <Stop offset="0" stopColor={theme.glows[i]} stopOpacity="0.95" /><Stop offset="1" stopColor={theme.glows[i]} stopOpacity="0" />
        </RadialGradient>
      ))}
    </Defs>
    <Rect width="390" height="844" fill={theme.bg} />
    {[0, 1, 2].map(i => <Rect key={i} width="390" height="844" fill={`url(#glow-${theme.id}-${i})`} />)}
    {theme.decor === 'stars' && STARS.map((p, i) => <Circle key={i} cx={p.x} cy={p.y} r={0.5 + p.r * 1.6} fill="#fff" opacity={0.35 + p.r * 0.6} />)}
    {theme.decor === 'bubbles' && BUBBLES.map((p, i) => (
      <Circle key={i} cx={p.x} cy={p.y} r={6 + p.r * 26} fill="#fff" fillOpacity={theme.dark ? 0.07 : 0.45} stroke="#fff" strokeOpacity="0.4" />
    ))}
    {theme.decor === 'hills' && (
      <>
        <Circle cx="300" cy="190" r="70" fill="#FDBA74" opacity="0.85" />
        <Path d="M0 700 Q90 620 190 690 T390 650 V844 H0 Z" fill="#4A1232" opacity="0.75" />
        <Path d="M0 770 Q140 700 260 765 T390 750 V844 H0 Z" fill="#230819" />
      </>
    )}
  </Svg>
);

/** Drawn once per theme and never animated, so it costs next to nothing on a slow phone. */
export const Background = memo(function Background({ theme }) {
  if (theme.id !== 'cartoon') {
    return <View style={StyleSheet.absoluteFill} pointerEvents="none"><GlowScene theme={theme} /></View>;
  }
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={theme.bg} /><Stop offset="1" stopColor="#FFE9F3" />
          </LinearGradient>
        </Defs>
        <Rect width="390" height="844" fill="url(#sky)" />
        <Circle cx="330" cy="96" r="62" fill="#FDE68A" /><Circle cx="330" cy="96" r="42" fill="#FBBF24" />
        {['#FB7185', '#FDBA74', '#FDE047', '#86EFAC', '#93C5FD'].map((c, i) => (
          <Path key={c} d={`M${-90 + i * 14} 470 a${200 - i * 14} ${200 - i * 14} 0 0 1 ${400 - i * 28} 0`} stroke={c} strokeWidth="14" fill="none" opacity="0.7" />
        ))}
        <Cloud x={34} y={130} /><Cloud x={240} y={260} s={0.8} /><Cloud x={60} y={520} s={1.1} />
        <Balloon x={352} y={430} color="#FB7185" /><Balloon x={28} y={300} color="#A78BFA" />
        <Path d="M0 690 Q100 610 220 690 T390 660 V844 H0 Z" fill="#86EFAC" />
        <Path d="M0 760 Q130 690 260 760 T390 745 V844 H0 Z" fill="#4ADE80" />
        <Flower x={46} y={792} color="#F472B6" /><Flower x={150} y={812} color="#fff" />
        <Flower x={286} y={790} color="#C084FC" /><Flower x={356} y={820} color="#FB923C" />
      </Svg>
    </View>
  );
});

const Owl = () => (
  <>
    <Path d="M24 40 L22 10 L46 26 Z M96 40 L98 10 L74 26 Z" fill="#7C3AED" />
    <Ellipse cx="60" cy="66" rx="44" ry="48" fill="#8B5CF6" />
    <Ellipse cx="60" cy="84" rx="28" ry="26" fill="#FDE68A" />
    <Circle cx="43" cy="50" r="18" fill="#fff" /><Circle cx="77" cy="50" r="18" fill="#fff" />
    <Circle cx="46" cy="52" r="8" fill={INK} /><Circle cx="74" cy="52" r="8" fill={INK} />
    <Circle cx="49" cy="49" r="3" fill="#fff" /><Circle cx="77" cy="49" r="3" fill="#fff" />
    <Path d="M52 64 H68 L60 76 Z" fill="#F97316" />
    <Path d="M18 62 q-10 24 12 36 M102 62 q10 24 -12 36" stroke="#6D28D9" strokeWidth="9" strokeLinecap="round" fill="none" />
    <Path d="M46 114 h10 M64 114 h10" stroke="#F97316" strokeWidth="6" strokeLinecap="round" />
  </>
);

/** Quizzy, the app's own little owl. */
export const Mascot = memo(function Mascot({ size = 120 }) {
  return <Svg width={size} height={size} viewBox="0 0 120 120"><Owl /></Svg>;
});

/**
 * The app logo: a smiling light bulb, for the moment curiosity pays off.
 * `lit={false}` shows it switched off, so the opening animation can turn it on.
 */
export const Logo = memo(function Logo({ size = 120, lit = true }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <Defs>
        <LinearGradient id="logo" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#38BDF8" /><Stop offset="1" stopColor="#6D28D9" />
        </LinearGradient>
      </Defs>
      <Rect width="1024" height="1024" rx="230" fill="url(#logo)" />
      {lit && <Path d="M512 90v70M230 200l52 52M794 200l-52 52M130 450h75M819 450h75" stroke="#fff" strokeWidth="34" strokeLinecap="round" />}
      <Path d="M512 230C360 230 270 340 270 460C270 560 340 610 380 680Q400 715 400 750H624Q624 715 644 680C684 610 754 560 754 460C754 340 664 230 512 230Z"
        fill={lit ? '#FDE047' : '#CBD5E1'} stroke="#fff" strokeWidth="24" />
      <Rect x="400" y="760" width="224" height="50" rx="25" fill="#64748B" />
      <Rect x="420" y="820" width="184" height="50" rx="25" fill="#64748B" />
      <Path d="M462 885h100q-8 40-50 40t-50-40Z" fill="#475569" />
      {[427, 597].map(x => <Circle key={x} cx={x} cy="470" r="36" fill={INK} />)}
      {[437, 607].map(x => <Circle key={x} cx={x} cy="460" r="10" fill="#fff" />)}
      <Path d="M440 560q72 70 144 0" stroke={INK} strokeWidth="30" fill="none" strokeLinecap="round" />
    </Svg>
  );
});
