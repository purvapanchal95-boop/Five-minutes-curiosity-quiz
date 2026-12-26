// Original cartoon artwork for Five-Minute Curiosity.
import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { C } from './theme';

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

/** Drawn once and never animated, so it costs next to nothing on a slow phone. */
export const Background = memo(function Background() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">
        <Defs>
          <LinearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={C.sky} /><Stop offset="1" stopColor="#FFE9F3" />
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
    <Circle cx="46" cy="52" r="8" fill={C.ink} /><Circle cx="74" cy="52" r="8" fill={C.ink} />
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

export const MARK = 'M392 372 C392 232 640 232 640 384 C640 488 512 480 512 600';
export const MARK_PLACE = 'translate(512 215) scale(0.38) translate(-512 -500)';

/**
 * The app logo: Quizzy, a question mark for curiosity and a clock set to five minutes.
 * `mark={false}` leaves the question mark out so the opening animation can draw it.
 */
export const Logo = memo(function Logo({ size = 120, mark = true }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 1024 1024">
      <Defs>
        <LinearGradient id="logo" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor="#38BDF8" /><Stop offset="0.55" stopColor="#A78BFA" /><Stop offset="1" stopColor="#FB7185" />
        </LinearGradient>
      </Defs>
      <Rect width="1024" height="1024" rx="230" fill="url(#logo)" />
      <Ellipse cx="300" cy="150" rx="230" ry="90" fill="#fff" opacity="0.22" transform="rotate(-24 300 150)" />
      {mark && (
        <G transform={MARK_PLACE}>
          <Path d={MARK} fill="none" stroke="#fff" strokeWidth="96" strokeLinecap="round" />
          <Circle cx="512" cy="724" r="58" fill="#fff" />
        </G>
      )}
      <G transform="translate(212 300) scale(5)"><Owl /></G>
      <Circle cx="806" cy="806" r="132" fill="#FDE047" stroke="#fff" strokeWidth="24" />
      <Path d="M806 806 V722 M806 806 L848 733" stroke={C.ink} strokeWidth="24" strokeLinecap="round" />
      <Circle cx="806" cy="806" r="18" fill={C.ink} />
    </Svg>
  );
});
