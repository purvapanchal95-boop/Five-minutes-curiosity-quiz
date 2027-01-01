// Themes. "night" (dark purple to cyan) is the standard one.
import { createContext, useContext } from 'react';

const dark = {
  dark: true, ink: '#FFFFFF', mut: 'rgba(255,255,255,0.74)', faint: 'rgba(255,255,255,0.18)', white: '#FFFFFF',
  link: '#67E8F9', good: '#6EE7B7', bad: '#FDA4AF', right: 'rgba(16,185,129,0.62)', wrong: 'rgba(244,63,94,0.6)',
  input: 'rgba(0,0,0,0.28)', track: 'rgba(255,255,255,0.22)', solid: '#2A1D52',
};
const light = {
  dark: false, ink: '#172554', mut: 'rgba(23,37,84,0.78)', faint: 'rgba(23,37,84,0.12)', white: '#FFFFFF',
  link: '#1D4ED8', good: '#047857', bad: '#BE123C', right: 'rgba(74,222,128,0.9)', wrong: 'rgba(253,164,175,0.95)',
  input: 'rgba(255,255,255,0.82)', track: 'rgba(23,37,84,0.22)', solid: '#FFF8E7',
};

export const THEMES = {
  night: { ...dark, id: 'night', name: '🌌 Night Glass', bg: '#120A2A', glows: ['#7C3AED', '#D946EF', '#22D3EE'], accent: '#7C3AED', buttons: ['#7C3AED', '#D946EF'], bar: '42,29,82' },
  cartoon: { ...light, id: 'cartoon', name: '🌈 Cartoon Sky', bg: '#8FD3FF', accent: '#6D28D9', buttons: ['#E11D48', '#EA580C'], bar: '255,255,255' },
  ocean: { ...dark, id: 'ocean', name: '🐠 Ocean', bg: '#04182B', glows: ['#0EA5E9', '#0D9488', '#2563EB'], decor: 'bubbles', accent: '#0369A1', buttons: ['#0369A1', '#0F766E'], bar: '8,47,73' },
  sunset: { ...dark, id: 'sunset', name: '🌇 Sunset', bg: '#2A0A1F', glows: ['#E11D48', '#F97316', '#7C3AED'], decor: 'hills', accent: '#BE123C', buttons: ['#BE123C', '#C2410C'], bar: '74,20,50' },
  galaxy: { ...dark, id: 'galaxy', name: '✨ Galaxy', bg: '#03030F', glows: ['#312E81', '#6D28D9', '#0E7490'], decor: 'stars', accent: '#4338CA', buttons: ['#4338CA', '#7E22CE'], bar: '20,18,50' },
  candy: { ...light, id: 'candy', name: '🍭 Candy', bg: '#FFF1F7', glows: ['#F9A8D4', '#A5F3FC', '#FDE68A'], decor: 'bubbles', accent: '#BE185D', buttons: ['#BE185D', '#7C3AED'], bar: '255,255,255' },
};

export const ThemeContext = createContext(THEMES.night);
export const useTheme = () => useContext(ThemeContext);
