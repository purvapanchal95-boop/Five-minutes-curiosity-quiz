// Short sound effects. They mix with music already playing and respect silent mode.
import { createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const FILES = {
  tap: require('../assets/sounds/tap.wav'),
  good: require('../assets/sounds/good.wav'),
  bad: require('../assets/sounds/bad.wav'),
  win: require('../assets/sounds/win.wav'),
  intro: require('../assets/sounds/intro.wav'),
};
const players = {};
let on = true;

export const setSoundOn = value => { on = value; };

export function preload() {
  setAudioModeAsync({ interruptionMode: 'mixWithOthers', playsInSilentMode: false, shouldPlayInBackground: false }).catch(() => {});
  for (const name of Object.keys(FILES)) {
    try { players[name] ||= createAudioPlayer(FILES[name]); } catch { /* sound is optional */ }
  }
}

export function play(name) {
  if (!on) return;
  try {
    const player = (players[name] ||= createAudioPlayer(FILES[name]));
    Promise.resolve(player.seekTo(0)).catch(() => {}).then(() => player.play()).catch(() => {});
  } catch { /* sound is optional */ }
}
