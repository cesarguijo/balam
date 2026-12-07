/**
 * @file Short marimba sounds (ADR 0056). The browser makes them (Web Audio),
 * so there are no files to download. Sound only goes along with what the
 * screen already says: without it, nothing is lost.
 */

/**
 * The do (C5), in vibrations per second. A low one is hardly heard on the
 * small speaker of a phone.
 */
const DO = 523;

/** Seconds from one note to the next. */
const GAP = 0.13;

/** Seconds a note takes to fade. */
const FADE = 0.5;

/**
 * The notes of each sound, as fractions of the do: mi is 5/4, sol is 3/2 and
 * the high do is 2. Notes with simple fractions sound good together.
 */
const SOUNDS = {
  right: [1, 3 / 2],
  notYet: [3 / 4], // one calm, lower note: not a punishment
  exercise: [1, 5 / 4, 3 / 2],
  task: [1, 5 / 4, 3 / 2, 2],
};

/** @typedef {keyof typeof SOUNDS} SoundName */

/** localStorage key: it exists only when the family turned the sound off. */
const OFF_KEY = 'sound-off';

/** The browser's sound machine; `null` until the first tap. */
let audio = null;

/**
 * Gives the notes of a sound. Pure, so it is tested in Node.
 * @param {SoundName} name
 * @returns {{ frequency: number, start: number }[]} Vibrations per second,
 * and the second each note starts.
 */
export function notesOf(name) {
  return SOUNDS[name].map((fraction, index) => ({
    frequency: DO * fraction,
    start: index * GAP,
  }));
}

/** @returns {boolean} */
export function isSoundOn() {
  return localStorage.getItem(OFF_KEY) === null;
}

/**
 * Turns the sound on or off, and remembers it on this phone.
 * @param {boolean} on
 */
export function setSound(on) {
  if (on) localStorage.removeItem(OFF_KEY);
  else localStorage.setItem(OFF_KEY, 'true');
}

/**
 * Gets the sound machine ready. Browsers allow sound only after a tap, so the
 * app calls it on each tap; after the first one it does almost nothing.
 */
export function prepareSound() {
  if (!isSoundOn() || !('AudioContext' in window)) return;
  audio ??= new AudioContext();
  if (audio.state !== 'running') audio.resume().catch(() => {});
}

/**
 * Plays one wave that starts strong and fades, like a struck bar.
 * @param {AudioContext} machine
 * @param {object} wave
 * @param {number} wave.frequency - Vibrations per second.
 * @param {number} wave.at - When, in the machine's clock.
 * @param {number} wave.volume - From 0 to 1.
 * @param {number} wave.fade - Seconds it takes to fade.
 */
function strike(machine, { frequency, at, volume, fade }) {
  const wave = new OscillatorNode(machine, { frequency });
  const loudness = new GainNode(machine, { gain: 0 });
  loudness.gain.setValueAtTime(0, at);
  loudness.gain.linearRampToValueAtTime(volume, at + 0.005);
  loudness.gain.exponentialRampToValueAtTime(0.001, at + fade);
  wave.connect(loudness).connect(machine.destination);
  wave.start(at);
  wave.stop(at + fade);
}

/**
 * Plays a sound, if it is on. It never fails: at worst, it is silent.
 * @param {SoundName} name
 * @example
 * playSound('right');
 */
export function playSound(name) {
  if (!isSoundOn()) return;
  prepareSound();
  if (!audio) return;
  for (const { frequency, start } of notesOf(name)) {
    const at = audio.currentTime + 0.02 + start;
    strike(audio, { frequency, at, volume: 0.3, fade: FADE });
    // The bright "tock" of a marimba: four times higher and very short
    strike(audio, { frequency: frequency * 4, at, volume: 0.08, fade: 0.1 });
  }
}
