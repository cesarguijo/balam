/**
 * @file Reads text aloud with the phone's own voice (ADR 0062). There are no
 * files to download. The voice only goes along with what the screen already
 * says, and the "Sonidos" switch also turns it off.
 */

import { t } from './i18n/es.js';
import { isSoundOn } from './sound.js';

/**
 * Writes a text the way it is said. Pure, so it is tested in Node.
 * @param {string} html - What the screen shows; it may have tags and symbols.
 * @returns {string} Plain words for the voice.
 * @example
 * spokenText('¿Cuánto es 12 ÷ 3?'); // '¿Cuánto es 12 entre 3?'
 */
export function spokenText(html) {
  const say = (key) => ` ${t(key)} `;
  return (
    html
      // A stacked fraction is said "12 sobre 3"
      .replace(
        /<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g,
        (_, top, bottom) => `${top}${say('speech.over')}${bottom}`,
      )
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/°C/g, say('speech.degrees'))
      .replace(/÷/g, say('speech.divided-by'))
      .replace(/×/g, say('speech.times'))
      .replace(/=/g, say('speech.equals'))
      // Between parentheses the sign belongs to the number: "negativo 2"
      .replace(/\([-−](\d[^()]*)?\)/g, `${say('speech.negative')}$1 `)
      .replace(/\(\+(\d[^()]*)?\)/g, `${say('speech.positive')}$1 `)
      // Between two of those numbers it is the operation
      .replace(/ \+ /g, say('speech.plus'))
      .replace(/ [-−] /g, say('speech.minus'))
      // A sign before a number, not the hyphen inside a word
      .replace(/(^|[\s(])[-−](?=\d)/g, `$1${say('speech.minus')}`)
      .replace(/(^|[\s(])\+(?=\d)/g, `$1${say('speech.plus')}`)
      .replace(/\s+/g, ' ')
      .replace(/ ([?.,:;!])/g, '$1')
      .trim()
  );
}

/** @returns {boolean} True when this phone can read and sound is on. */
export function canSpeak() {
  return 'speechSynthesis' in globalThis && isSoundOn();
}

/** Stops the voice, if it is reading. */
export function stopSpeaking() {
  globalThis.speechSynthesis?.cancel();
}

/**
 * Reads a text aloud, instead of whatever it was reading.
 * @param {string} html
 */
export function speak(html) {
  if (!canSpeak()) return;
  stopSpeaking();
  const message = new SpeechSynthesisUtterance(spokenText(html));
  message.lang = 'es-US';
  // A bit calmer than the default: easier to follow. The pitch stays natural
  message.rate = 0.95;
  speechSynthesis.speak(message);
}
