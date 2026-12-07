/**
 * @file Short marimba sounds (ADR 0056). The browser makes them (Web Audio),
 * so there are no files to download. Sound only goes along with what the
 * screen already says: without it, nothing is lost.
 */

/**
 * The do (C5) of a tuned piano, in vibrations per second. A low one is hardly heard on the
 * small speaker of a phone.
 */
const DO = 523.25;

/** Seconds from one note to the next. */
const GAP = 0.13;

/** Seconds a note takes to fade. */
const FADE = 0.4;

/** Seconds the last note takes to fade: it rings longer, as an ending. */
const LAST_FADE = 0.8;

/**
 * The notes of each sound, as fractions of the do: mi is 5/4, sol is 3/2 and
 * the high do is 2. Notes with simple fractions sound good together.
 */
const SOUNDS = {
  right: [1, 3 / 2],
  notYet: [3 / 4], // one calm, lower note: not a punishment
  exercise: [1, 5 / 4, 3 / 2],
  task: [1, 5 / 4, 3 / 2, 2],
  full: [2], // the "ding!" that closes a filled ring
};

/** @typedef {keyof typeof SOUNDS} SoundName */

/** localStorage key: it exists only when the family turned the sound off. */
const OFF_KEY = 'sound-off';

/** The browser's sound machine; `null` until the first tap. */
let audio = null;

/**
 * Gives the notes of a sound. Pure, so it is tested in Node.
 * @param {SoundName} name
 * @returns {{ frequency: number, start: number, fade: number }[]} Vibrations
 * per second, the second each note starts and the seconds it takes to fade.
 */
export function notesOf(name) {
  return SOUNDS[name].map((fraction, index, notes) => ({
    frequency: DO * fraction,
    start: index * GAP,
    fade: index === notes.length - 1 ? LAST_FADE : FADE,
  }));
}

/**
 * Gives where the pitch of a filling ring starts and ends: the fuller, the
 * higher, like a glass of water. Empty is the do and full is the high do.
 * @param {number} from - How full it was, from 0 to 100.
 * @param {number} to - How full it ends, from 0 to 100.
 * @returns {{ start: number, end: number }} Vibrations per second.
 */
export function fillPitches(from, to) {
  const pitch = (level) => DO * (1 + level / 100);
  return { start: pitch(from), end: pitch(to) };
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
 * @param {number} [delay] - Seconds to wait before it sounds.
 * @example
 * playSound('right');
 */
export function playSound(name, delay = 0) {
  if (!isSoundOn()) return;
  prepareSound();
  if (!audio) return;
  for (const { frequency, start, fade } of notesOf(name)) {
    const at = audio.currentTime + 0.02 + delay + start;
    strike(audio, { frequency, at, volume: 0.3, fade });
    // The bright "tock" of a marimba: four times higher and very short
    strike(audio, { frequency: frequency * 4, at, volume: 0.05, fade: 0.07 });
  }
}

/**
 * Plays a tone that goes up while a ring fills, if the sound is on.
 * @param {number} from - How full it was, from 0 to 100.
 * @param {number} to - How full it ends, from 0 to 100.
 * @param {object} time
 * @param {number} time.delay - Seconds until the ring starts to fill.
 * @param {number} time.duration - Seconds it takes to fill.
 */
export function playFill(from, to, { delay, duration }) {
  if (!isSoundOn()) return;
  prepareSound();
  if (!audio) return;
  const { start, end } = fillPitches(from, to);
  const at = audio.currentTime + delay;
  const wave = new OscillatorNode(audio, { frequency: start });
  const loudness = new GainNode(audio, { gain: 0 });
  wave.frequency.setValueAtTime(start, at);
  wave.frequency.exponentialRampToValueAtTime(end, at + duration);
  // Soft in and out, so it does not click
  loudness.gain.setValueAtTime(0, at);
  loudness.gain.linearRampToValueAtTime(0.15, at + 0.1);
  loudness.gain.setValueAtTime(0.15, at + duration - 0.15);
  loudness.gain.linearRampToValueAtTime(0, at + duration);
  wave.connect(loudness).connect(audio.destination);
  wave.start(at);
  wave.stop(at + duration);
}

/**
 * Makes the phone vibrate very shortly, if it can. The "Sonidos" switch also
 * keeps the phone still.
 * @param {number} [ms] - Milliseconds.
 */
export function buzz(ms = 30) {
  if (isSoundOn()) navigator.vibrate?.(ms);
}
