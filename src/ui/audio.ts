// Sons gerados no navegador (sem arquivos): notificação, toque de chamada e o áudio da entrevista para o laboratório.
let ctx: AudioContext | null = null;
export let soundOn = true;
export function setSound(on: boolean) {
  soundOn = on;
}

function ac() {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, dur: number, vol = 0.15, type: OscillatorType = 'sine') {
  const c = ac();
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, c.currentTime + start);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.05);
}

export function playNotif() {
  if (!soundOn) return;
  try {
    tone(880, 0, 0.18, 0.12);
    tone(1320, 0.09, 0.25, 0.1);
  } catch {}
}

export function playGood() {
  if (!soundOn) return;
  try {
    tone(523, 0, 0.15, 0.1, 'triangle');
    tone(659, 0.1, 0.15, 0.1, 'triangle');
    tone(784, 0.2, 0.3, 0.1, 'triangle');
  } catch {}
}

export function playBad() {
  if (!soundOn) return;
  try {
    tone(220, 0, 0.25, 0.12, 'sawtooth');
    tone(196, 0.12, 0.3, 0.1, 'sawtooth');
  } catch {}
}

let ringTimer: number | undefined;
export function startRing() {
  stopRing();
  if (!soundOn) return;
  const ring = () => {
    try {
      for (let i = 0; i < 2; i++) {
        tone(740, i * 0.4, 0.3, 0.1);
        tone(988, i * 0.4 + 0.15, 0.3, 0.08);
      }
    } catch {}
    try {
      navigator.vibrate?.([400, 200, 400]);
    } catch {}
  };
  ring();
  ringTimer = window.setInterval(ring, 2200);
}
export function stopRing() {
  if (ringTimer) clearInterval(ringTimer);
  ringTimer = undefined;
}

// Voz (Web Speech API), opcional
export let voiceOn = false;
export function setVoice(on: boolean) {
  voiceOn = on;
  if (!on) speechSynthesis?.cancel();
}
export function speak(text: string, pitch = 1) {
  if (!voiceOn || !('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text.replace(/\[.*?\]/g, ''));
    u.lang = 'pt-BR';
    u.pitch = pitch;
    u.rate = 1.02;
    const v = speechSynthesis.getVoices().find((v) => v.lang?.toLowerCase().startsWith('pt'));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch {}
}

// Áudio da entrevista: voz (ruído filtrado na faixa da fala), sino (parciais inarmônicos) e trem (ruído grave ritmado)
export interface Mixer {
  setBands: (low: number, mid: number, high: number) => void;
  stop: () => void;
  analyser: AnalyserNode;
}

function noiseBuffer(c: AudioContext, secs: number) {
  const b = c.createBuffer(1, c.sampleRate * secs, c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

export function playInterview(): Mixer {
  const c = ac();
  const out = c.createGain();
  out.gain.value = 0.9;
  const analyser = c.createAnalyser();
  analyser.fftSize = 256;
  out.connect(analyser).connect(c.destination);

  // Faixas
  const lowG = c.createGain();
  const midG = c.createGain();
  const highG = c.createGain();
  lowG.connect(out);
  midG.connect(out);
  highG.connect(out);

  const sources: AudioScheduledSourceNode[] = [];
  const nb = noiseBuffer(c, 4);

  // Voz: ruído passa-banda modulado em sílabas
  const vSrc = c.createBufferSource();
  vSrc.buffer = nb;
  vSrc.loop = true;
  const vBp = c.createBiquadFilter();
  vBp.type = 'bandpass';
  vBp.frequency.value = 700;
  vBp.Q.value = 1.4;
  const vAm = c.createGain();
  vAm.gain.value = 0;
  const lfo = c.createOscillator();
  lfo.frequency.value = 4.5;
  const lfoG = c.createGain();
  lfoG.gain.value = 0.6;
  lfo.connect(lfoG).connect(vAm.gain);
  vSrc.connect(vBp).connect(vAm).connect(midG);
  vSrc.start();
  lfo.start();
  sources.push(vSrc, lfo);

  // Sino: 3 badaladas que se repetem
  const bellBus = c.createGain();
  bellBus.gain.value = 0.25;
  bellBus.connect(highG);
  const partials = [1, 2.76, 5.4, 8.93];
  const strike = (t: number) => {
    for (const p of partials) {
      const o = c.createOscillator();
      const g = c.createGain();
      o.frequency.value = 520 * p;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.4 / p, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.4);
      o.connect(g).connect(bellBus);
      o.start(t);
      o.stop(t + 2.5);
    }
  };
  let bellTimer = 0;
  const bells = () => {
    const t0 = c.currentTime + 0.3;
    strike(t0);
    strike(t0 + 1.6);
    strike(t0 + 3.2);
  };
  bells();
  bellTimer = window.setInterval(bells, 9000);

  // Trem: ruído grave com batidas de trilho
  const tSrc = c.createBufferSource();
  tSrc.buffer = nb;
  tSrc.loop = true;
  const tLp = c.createBiquadFilter();
  tLp.type = 'lowpass';
  tLp.frequency.value = 160;
  const tG = c.createGain();
  tG.gain.value = 0.9;
  const clack = c.createOscillator();
  clack.type = 'square';
  clack.frequency.value = 2.2;
  const clackG = c.createGain();
  clackG.gain.value = 0.5;
  clack.connect(clackG).connect(tG.gain);
  tSrc.connect(tLp).connect(tG).connect(lowG);
  tSrc.start();
  clack.start();
  sources.push(tSrc, clack);

  const setBands = (low: number, mid: number, high: number) => {
    const t = c.currentTime;
    lowG.gain.setTargetAtTime((low / 100) * 1.4, t, 0.05);
    midG.gain.setTargetAtTime((mid / 100) * 1.2, t, 0.05);
    highG.gain.setTargetAtTime((high / 100) * 1.6, t, 0.05);
  };
  return {
    setBands,
    analyser,
    stop: () => {
      clearInterval(bellTimer);
      for (const s of sources) {
        try {
          s.stop();
        } catch {}
      }
      out.disconnect();
    },
  };
}
