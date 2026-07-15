// Web Audio API Synthesizer for game sound effects
let isMutedGlobal = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  return AudioContextClass ? new AudioContextClass() : null;
}

export function setMuted(muted: boolean) {
  isMutedGlobal = muted;
  if (typeof window !== 'undefined') {
    localStorage.setItem('flipgame_muted', muted ? 'true' : 'false');
  }
}

export function isMuted(): boolean {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('flipgame_muted');
    if (saved !== null) {
      isMutedGlobal = saved === 'true';
    }
  }
  return isMutedGlobal;
}

function playTone(freq: number, type: OscillatorType, duration: number, delay = 0, volume = 0.1) {
  if (isMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

  gain.gain.setValueAtTime(volume, ctx.currentTime + delay);
  // Linear ramp down to prevent click pops
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration);
}

export function playFlip() {
  // A quick short high-frequency tick for card flipping
  playTone(800, 'triangle', 0.08, 0, 0.08);
}

export function playMatch() {
  // A pleasant dual-tone arpeggio
  playTone(523.25, 'sine', 0.15, 0, 0.1); // C5
  playTone(659.25, 'sine', 0.25, 0.08, 0.15); // E5
}

export function playMismatch() {
  // A low dull buzz
  playTone(150, 'sawtooth', 0.25, 0, 0.12);
  playTone(145, 'sawtooth', 0.25, 0.05, 0.1);
}

export function playWin() {
  // A joyous ascending major chord melody
  const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
  notes.forEach((freq, idx) => {
    playTone(freq, 'sine', 0.4, idx * 0.09, 0.08);
  });
}
