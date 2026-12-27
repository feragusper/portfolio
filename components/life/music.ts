/** Sound and tunes for the piano. Nothing here makes noise until `playNotes` is called. */

export type Style = "classical" | "jazz" | "tango";

let context: AudioContext | undefined;

/** Must first be called from a click, or the browser keeps the context silent. */
export function wakeSound() {
  context ??= new AudioContext();
  void context.resume();
}

/** Oscillators per style: a plain piano, an electric piano and something close to a bandoneon. */
const VOICES: Record<Style, { waves: [OscillatorType, number, number][]; attack: number; cutoff: number }> = {
  classical: { waves: [["triangle", 1, 1], ["sine", 2, 0.35], ["sine", 3, 0.12]], attack: 0.005, cutoff: 4200 },
  jazz: { waves: [["sine", 1, 1], ["sine", 2, 0.25], ["triangle", 4, 0.08]], attack: 0.008, cutoff: 2600 },
  tango: { waves: [["sawtooth", 1, 0.5], ["sawtooth", 1.006, 0.4], ["square", 2, 0.1]], attack: 0.03, cutoff: 1900 },
};

export function playNotes(midis: number[], seconds: number, style: Style) {
  if (!context) return;
  const voice = VOICES[style];
  const now = context.currentTime;
  const end = now + seconds;
  const volume = context.createGain();
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = voice.cutoff;
  volume.gain.setValueAtTime(0.0001, now);
  volume.gain.exponentialRampToValueAtTime(0.2 / Math.sqrt(midis.length), now + voice.attack);
  volume.gain.exponentialRampToValueAtTime(0.0001, end);
  filter.connect(volume).connect(context.destination);
  for (const midi of midis) {
    for (const [type, ratio, level] of voice.waves) {
      const wave = context.createOscillator();
      const gain = context.createGain();
      wave.type = type;
      wave.frequency.value = 440 * 2 ** ((midi - 69) / 12) * ratio;
      gain.gain.value = level;
      wave.connect(gain).connect(filter);
      wave.start(now);
      wave.stop(end);
    }
  }
}

const SCALE = [0, 2, 4, 5, 7, 9, 11];

/** What one key does: a note in classical, a seventh chord in jazz, an octave in tango. */
export function voicing(midi: number, style: Style): number[] {
  if (style === "classical") return [midi];
  if (style === "tango") return [midi, midi - 12];
  const degree = SCALE.indexOf(midi % 12);
  if (degree < 0) return [midi, midi + 3, midi + 6, midi + 9];
  return [0, 2, 4, 6].map((step) => midi - SCALE[degree] + SCALE[(degree + step) % 7] + 12 * Math.floor((degree + step) / 7));
}

export type Tune = { beat: number; notes: [at: number, midis: number[], beats: number][] };

/** Opening of Bach's Prelude in C, BWV 846 (public domain). */
const PRELUDE: Tune = {
  beat: 0.22,
  notes: [[60, 64, 67, 72, 76], [60, 62, 69, 74, 77], [59, 62, 67, 74, 77], [60, 64, 67, 72, 76]].flatMap((bar, b) =>
    [0, 1, 2, 3, 4, 2, 3, 4].map((n, i): Tune["notes"][number] => [b * 8 + i, [bar[n]], 4]),
  ),
};

/** Two small tunes written for this site. */
const SWING: Tune = {
  beat: 0.42,
  notes: [
    [0, [50, 60, 65], 1.8], [0, [69], 0.6], [0.67, [72], 0.4], [1, [74], 0.6], [1.67, [72], 0.4], [2, [69], 0.6], [2.67, [65], 0.4], [3, [68], 0.8],
    [4, [43, 59, 65], 1.8], [4, [67], 0.6], [4.67, [71], 0.4], [5, [74], 0.6], [5.67, [77], 0.4], [6, [76], 0.6], [6.67, [74], 0.4], [7, [71], 0.8],
    [8, [48, 59, 64], 3.5], [8, [72], 0.6], [8.67, [76], 0.4], [9, [67], 1.4], [10.67, [71], 0.4], [11, [72], 2.5],
  ],
};
const MILONGA: Tune = {
  beat: 0.3,
  notes: [
    [0, [45, 57], 0.7], [1.5, [52, 60], 0.7], [3, [52, 60], 0.7], [4, [45, 57], 0.7], [5.5, [52, 60], 0.7], [7, [52, 60], 0.7],
    [8, [50, 57], 0.7], [9.5, [53, 62], 0.7], [11, [53, 62], 0.7], [12, [40, 56], 0.7], [13.5, [52, 62], 0.7], [15, [52, 62], 0.7], [16, [45, 57], 0.5], [17, [40, 56], 0.5], [18, [45, 57], 0.6],
    [0, [76], 1.4], [1.5, [75], 0.5], [2, [76], 0.9], [3, [72], 1], [4, [69], 1.5], [6, [71], 0.8], [7, [72], 0.8],
    [8, [74], 1.4], [9.5, [73], 0.5], [10, [74], 0.9], [11, [77], 1], [12, [76], 1.5], [14, [71], 0.8], [15, [68], 0.8], [16, [69], 0.5], [17, [68], 0.5], [18, [69], 0.9],
  ],
};

export const TUNES: Record<Style, Tune> = { classical: PRELUDE, jazz: SWING, tango: MILONGA };
