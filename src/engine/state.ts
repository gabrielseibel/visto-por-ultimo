import type { Action, GameState, Role, Toast } from './types';
import { DEDUCTIONS, dedById, evById, KEY_EVIDENCE } from '../case/evidence';
import { CHAPTERS, FINAL_QUESTIONS } from '../case/chapters';
import { CALLS, DL_AFTER, DL_INTRO, DL_QUESTIONS, LENA_FAKE, LENA_REAL, NPCS } from '../case/npc';
import { PIN } from '../case/phone';

const rid = () => Math.random().toString(36).slice(2, 9);

export function initialState(code: string, hostId: string): GameState {
  return {
    v: 1,
    code,
    mode: 'multi',
    difficulty: 'investigador',
    started: false,
    startedAt: 0,
    hostId,
    players: {},
    chapter: 0,
    phase: 'intro',
    flags: {},
    mural: [],
    deductions: [],
    fired: [],
    notifs: [],
    toasts: [],
    call: null,
    phone: { unlocked: false, battery: 64, wifi: false, rastro: 0, pinTries: 0, offUntil: 0, wipeLeftMs: null, wiped: false },
    dyn: {},
    asked: [],
    pendrive: [],
    votes: {},
    theories: {},
    hints: { used: 0, level: {} },
    stats: { pinsBy: {}, failedBy: {}, dedBy: {}, chapterTimes: [] },
    paused: false,
    ending: null,
    epilogues: [],
    endedAt: 0,
  };
}

export const ALL_ROLES: Role[] = ['celular', 'central', 'analista', 'contato'];

export function rolesOf(s: GameState, playerId: string): Role[] {
  if (s.mode === 'sofa') return [...ALL_ROLES];
  const p = s.players[playerId];
  if (!p || !p.role) return [];
  const taken = new Set(Object.values(s.players).filter((x) => x.role && x.connected).map((x) => x.role));
  const out: Role[] = [p.role];
  if (p.role === 'central') {
    if (!taken.has('analista')) out.push('analista');
    if (!taken.has('contato')) out.push('contato');
  }
  return out;
}

export function whoHas(s: GameState, role: Role): string[] {
  return Object.values(s.players)
    .filter((p) => rolesOf(s, p.id).includes(role))
    .map((p) => p.name);
}

function toast(s: GameState, text: string, kind: Toast['kind'] = 'info') {
  s.toasts.push({ id: rid(), text, at: Date.now(), kind });
  if (s.toasts.length > 8) s.toasts = s.toasts.slice(-8);
}

function notify(s: GameState, app: string, title: string, body: string) {
  s.notifs.push({ id: rid(), app, title, body, at: Date.now() });
  if (s.notifs.length > 30) s.notifs = s.notifs.slice(-30);
}

function pin(s: GameState, ev: string, by: string) {
  if (!evById[ev] || s.mural.some((c) => c.id === ev)) return false;
  s.mural.push({ id: ev, by, at: Date.now() });
  s.stats.pinsBy[by] = (s.stats.pinsBy[by] ?? 0) + 1;
  return true;
}

function pushDyn(s: GameState, chat: string, from: 'me' | 'them' | 'sys', lines: string[], time?: string) {
  s.dyn[chat] = s.dyn[chat] ?? [];
  for (const text of lines) s.dyn[chat].push({ from, text, time });
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

function wipeMinutes(s: GameState): number | null {
  if (s.difficulty === 'tranquilo') return null;
  const base = s.difficulty === 'noite' ? 9 : 12;
  const min = s.difficulty === 'noite' ? 3 : 4;
  return Math.max(min, base - 2 * s.phone.rastro);
}

interface Trigger {
  id: string;
  when: (s: GameState) => boolean;
  run: (s: GameState) => void;
  repeat?: boolean;
}

const TRIGGERS: Trigger[] = [
  {
    id: 'tr_mae_online',
    when: (s) => s.phone.wifi && s.chapter >= 1 && s.phase === 'play' && !s.call,
    run: (s) => {
      s.call = { id: 'mae', status: 'ringing', line: 0 };
      pushDyn(s, 'zapp_mae', 'them', ['LENA?? teu zap ficou online agora!!!', 'filha é tu??'], 'agora');
      notify(s, 'Zapp', 'Mãe', 'LENA?? teu zap ficou online agora!!!');
    },
  },
  {
    id: 'tr_remote',
    when: (s) => s.chapter >= 3 && !!s.flags.wifi_usado,
    run: (s) => {
      s.flags.acesso_remoto = true;
      notify(s, 'Nuvem', 'Novo acesso à sua conta', 'Um dispositivo em Rio Claro do Oeste acessou sua conta agora.');
    },
  },
  {
    id: 'tr_lenas',
    when: (s) => s.chapter === 4 && s.phase === 'play' && s.phone.wifi,
    run: (s) => {
      pushDyn(s, LENA_REAL.id, 'them', DL_INTRO.real, '01:44');
      pushDyn(s, LENA_FAKE.id, 'them', DL_INTRO.fake, '01:45');
      s.flags.lenas = true;
      notify(s, 'Zapp', LENA_REAL.name, DL_INTRO.real[0]);
      notify(s, 'Zapp', LENA_FAKE.name, DL_INTRO.fake[0]);
    },
  },
  {
    id: 'tr_delegado',
    when: (s) => s.chapter === 4 && !!s.flags.lena_decidida && !s.call,
    run: (s) => {
      s.call = { id: 'delegado', status: 'ringing', line: 0 };
    },
  },
  {
    id: 'tr_wipe',
    when: (s) => s.chapter === 5 && s.phase === 'play',
    run: (s) => {
      const min = wipeMinutes(s);
      if (min == null) {
        notify(s, 'Nuvem', 'Limpeza remota solicitada', 'O modo Tranquilo bloqueou a limpeza. Sem pressa.');
        return;
      }
      s.phone.wipeLeftMs = min * 60_000;
      notify(s, 'Nuvem', 'Limpeza remota agendada', `Este dispositivo será apagado em ${min} minutos.`);
      toast(s, `Limpeza remota agendada: ${min} minutos. Cada ponto de rastro custou 2 minutos.`, 'bad');
    },
  },
  {
    id: 'tr_real_ch5',
    when: (s) => s.chapter === 5 && s.phase === 'play' && !!s.flags.lena_real && s.phone.wifi && !s.phone.wiped,
    run: (s) => {
      pushDyn(s, LENA_REAL.id, 'them', DL_AFTER.real_ch5, '04:09');
      notify(s, 'Zapp', LENA_REAL.name, DL_AFTER.real_ch5[0]);
    },
  },
  {
    id: 'tr_fake_ask',
    when: (s) => s.chapter === 5 && !!s.flags.confiou_falsa && s.deductions.includes('ded_local') && s.phone.wifi && !s.phone.wiped,
    run: (s) => {
      pushDyn(s, LENA_FAKE.id, 'them', DL_AFTER.fake_ask_location, '04:20');
      s.flags.falsa_pediu = true;
      notify(s, 'Zapp', LENA_FAKE.name, DL_AFTER.fake_ask_location[0]);
    },
  },
];

function runTriggers(s: GameState) {
  for (let guard = 0; guard < 5; guard++) {
    let any = false;
    for (const tr of TRIGGERS) {
      if (s.fired.includes(tr.id)) continue;
      if (tr.when(s)) {
        s.fired.push(tr.id);
        tr.run(s);
        any = true;
      }
    }
    if (!any) break;
  }
}

function checkGate(s: GameState) {
  if (s.phase !== 'play' || s.chapter >= 5) return;
  const ch = CHAPTERS[s.chapter];
  if (ch.gate(s)) {
    s.phase = 'closing';
    s.stats.chapterTimes[s.chapter] = Date.now();
  }
}

function allTheories(s: GameState) {
  const active = Object.values(s.players).filter((p) => p.connected);
  const got = s.theories[String(s.chapter)] ?? {};
  return active.every((p) => got[p.id]);
}

export function finalAnswers(s: GameState): Record<string, string> | null {
  const players = s.mode === 'sofa' ? Object.values(s.players).slice(0, 1) : Object.values(s.players).filter((p) => p.connected);
  if (!players.length) return null;
  const out: Record<string, string> = {};
  for (const q of FINAL_QUESTIONS) {
    if ('only' in q && q.only && !s.deductions.includes(q.only)) continue;
    const votes = s.votes[q.id] ?? {};
    const vals = players.map((p) => votes[p.id]);
    if (vals.some((v) => !v) || new Set(vals).size !== 1) return null;
    out[q.id] = vals[0];
  }
  return out;
}

export function computeEnding(s: GameState, v: Record<string, string>) {
  const keys = s.pendrive.filter((e) => KEY_EVIDENCE.includes(e)).length;
  let ending: string;
  if (s.flags.contou_local_falsa) ending = 'chegaram';
  else if (v.local !== 'sitio') ending = 'sinal';
  else if (v.busca === 'brandt') ending = 'escolta';
  else if ((v.dossie === 'promotoria' || v.dossie === 'marta') && keys >= 3 && v.culpado === 'rogerio') ending = 'manchete';
  else ending = 'volta';
  const ep: string[] = [];
  if (s.deductions.includes('ded_fonte')) {
    if (v.fonte === 'sim' && (v.dossie === 'redes' || v.dossie === 'brandt')) ep.push('queimada');
    else if (v.dossie === 'promotoria' || v.dossie === 'marta') ep.push('protegida');
  }
  if (v.culpado === 'diego') ep.push('bode');
  if (s.flags.mae_contatada) ep.push('obrigada');
  return { ending, epilogues: ep, keys };
}

export function reduce(prev: GameState, a: Action): GameState {
  const s: GameState = structuredClone(prev);
  s.v++;
  const now = Date.now();
  switch (a.t) {
    case 'join': {
      const p = s.players[a.id];
      if (p) {
        p.connected = true;
        p.name = a.name || p.name;
      } else s.players[a.id] = { id: a.id, name: a.name || 'Jogador', role: null, connected: true };
      break;
    }
    case 'leave':
      if (s.players[a.id]) s.players[a.id].connected = false;
      break;
    case 'role': {
      if (a.role) for (const p of Object.values(s.players)) if (p.role === a.role && p.id !== a.id) p.role = null;
      if (s.players[a.id]) s.players[a.id].role = a.role;
      break;
    }
    case 'start': {
      s.started = true;
      s.startedAt = now;
      s.difficulty = a.difficulty;
      s.mode = a.mode;
      s.chapter = 0;
      s.phase = 'intro';
      pin(s, 'ev_vendedor', 'Vocês');
      break;
    }
    case 'advance': {
      if (s.phase === 'intro') s.phase = CHAPTERS[s.chapter].theory ? 'theory' : 'play';
      else if (s.phase === 'theory') s.phase = 'play';
      else if (s.phase === 'closing' && s.chapter < 5) {
        s.chapter++;
        s.phase = 'intro';
        if (s.difficulty === 'investigador') s.phone.battery = Math.min(100, s.phone.battery + 35);
        if (s.difficulty === 'tranquilo') s.phone.battery = 100;
        toast(s, CHAPTERS[s.chapter].title, 'info');
      }
      break;
    }
    case 'theory': {
      const k = String(s.chapter);
      s.theories[k] = s.theories[k] ?? {};
      s.theories[k][a.id] = a.answer;
      if (s.phase === 'theory' && allTheories(s)) s.phase = 'play';
      break;
    }
    case 'flag':
      s.flags[a.key] = a.value ?? true;
      break;
    case 'flags':
      for (const k of a.keys) s.flags[k] = true;
      break;
    case 'pin':
      if (pin(s, a.ev, a.by)) toast(s, `📌 ${a.by} fixou: ${evById[a.ev].title}`, 'info');
      break;
    case 'unpin':
      s.mural = s.mural.filter((c) => c.id !== a.ev);
      s.pendrive = s.pendrive.filter((e) => e !== a.ev);
      break;
    case 'link': {
      const evs = [...new Set(a.evs)];
      const exact = DEDUCTIONS.find((d) => d.recipes.some((r) => sameSet(r, evs)));
      if (exact) {
        if (s.deductions.includes(exact.id)) toast(s, `Vocês já concluíram isso: ${exact.title}.`, 'info');
        else if (exact.chapter > s.chapter)
          toast(s, 'Faz sentido… mas ainda falta contexto. Guardem essa ligação para mais tarde.', 'hint');
        else {
          s.deductions.push(exact.id);
          const names = [...new Set(evs.map((e) => s.mural.find((c) => c.id === e)?.by ?? a.by))];
          s.stats.dedBy[exact.id] = names;
          toast(s, `🧵 Dedução: ${exact.title}`, 'good');
        }
      } else {
        const near = DEDUCTIONS.find(
          (d) => !s.deductions.includes(d.id) && d.chapter <= s.chapter && d.recipes.some((r) => r.length === 3 && evs.length === 2 && evs.every((e) => r.includes(e))),
        );
        if (near) toast(s, 'Quase: falta uma peça nessa ligação.', 'hint');
        else {
          toast(s, 'Não bate. Essas pistas não se conectam assim.', 'bad');
          s.stats.failedBy[a.by] = (s.stats.failedBy[a.by] ?? 0) + 1;
        }
      }
      break;
    }
    case 'unlock': {
      if (s.phone.unlocked) break;
      if (a.pin === PIN) {
        s.phone.unlocked = true;
        toast(s, '🔓 Celular desbloqueado', 'good');
      } else {
        s.phone.pinTries++;
        toast(s, `PIN incorreto (${s.phone.pinTries} tentativa${s.phone.pinTries > 1 ? 's' : ''})`, 'bad');
      }
      break;
    }
    case 'openApp': {
      if (s.difficulty === 'tranquilo' || s.phone.wiped) break;
      const heavy = ['mapas', 'camera', 'galeria'].includes(a.app);
      const cost = (heavy ? 2 : 1) * (s.difficulty === 'noite' ? 2 : 1);
      s.phone.battery = Math.max(0, s.phone.battery - cost);
      if (s.phone.battery === 0) {
        s.phone.offUntil = now + 45_000;
        toast(s, '🔋 A bateria acabou. O celular vai ligar de novo em 45 segundos.', 'bad');
      }
      break;
    }
    case 'wifi': {
      if (a.on && !s.phone.wifi) {
        s.phone.wifi = true;
        s.flags.wifi_usado = true;
        if (s.chapter >= 1) {
          s.phone.rastro++;
          toast(s, `📶 Wi-Fi ligado. Rastro: ${s.phone.rastro}`, s.difficulty === 'tranquilo' ? 'info' : 'bad');
        }
      } else if (!a.on) s.phone.wifi = false;
      break;
    }
    case 'seenNotifs':
      for (const n of s.notifs) n.seen = true;
      break;
    case 'call': {
      if (a.act === 'start') {
        if (!s.call && a.choice && CALLS[a.choice]) s.call = { id: a.choice, status: 'active', line: 0 };
        break;
      }
      if (!s.call) break;
      const script = CALLS[s.call.id];
      if (a.act === 'answer') s.call.status = 'active';
      else if (a.act === 'decline') {
        if (s.call.id === 'mae') s.call = null;
      } else if (a.act === 'next') s.call.line++;
      else if (a.act === 'choose' && a.choice && !s.call.choice) {
        s.call.choice = a.choice;
        s.call.line = 0;
        const ch = script.choices.find((c) => c.id === a.choice);
        if (ch?.flags) for (const f of ch.flags) s.flags[f] = true;
        if (ch?.rastro && s.difficulty !== 'tranquilo') {
          s.phone.rastro += ch.rastro;
          toast(s, `O delegado sabe mais do que devia. Rastro +${ch.rastro}`, 'bad');
        }
        if (script.id === 'delegado') s.flags.ligacao_delegado = true;
      } else if (a.act === 'close') {
        s.flags[`call_${s.call.id}_done`] = true;
        s.call = null;
      }
      break;
    }
    case 'ask': {
      if (s.asked.includes(a.q)) break;
      s.asked.push(a.q);
      const dl = DL_QUESTIONS.find((q) => q.id === a.q);
      if (dl) {
        pushDyn(s, LENA_REAL.id, 'me', [dl.text]);
        pushDyn(s, LENA_REAL.id, 'them', dl.real);
        pushDyn(s, LENA_FAKE.id, 'me', [dl.text]);
        pushDyn(s, LENA_FAKE.id, 'them', dl.fake);
        break;
      }
      for (const npc of NPCS) {
        const q = npc.questions.find((x) => x.id === a.q);
        if (q?.flags) for (const f of q.flags) s.flags[f] = true;
      }
      break;
    }
    case 'decide': {
      if (s.flags.lena_decidida) break;
      s.flags.lena_decidida = true;
      if (a.who === 'real') {
        s.flags.lena_real = true;
        pushDyn(s, LENA_REAL.id, 'them', DL_AFTER.real_ok);
        pushDyn(s, LENA_FAKE.id, 'them', DL_AFTER.fake_after_ok);
        pin(s, 'ev_lena_viva', 'Vocês');
        pin(s, 'ev_impostor', 'Vocês');
        toast(s, 'A Lena verdadeira respondeu.', 'good');
      } else {
        s.flags.confiou_falsa = true;
        pushDyn(s, LENA_FAKE.id, 'them', DL_AFTER.fake_trusted);
        pushDyn(s, LENA_REAL.id, 'them', DL_AFTER.real_after_wrong);
        toast(s, 'Vocês escolheram em quem acreditar.', 'info');
      }
      break;
    }
    case 'tellFake': {
      if (s.flags.contou_local_falsa) break;
      s.flags.contou_local_falsa = true;
      pushDyn(s, LENA_FAKE.id, 'me', ['ela tá no sítio da avó, na Linha Tigre']);
      pushDyn(s, LENA_FAKE.id, 'them', DL_AFTER.fake_got_location);
      break;
    }
    case 'pendrive': {
      if (a.add) {
        if (s.phone.wiped) toast(s, 'O celular foi apagado. Não há mais o que copiar.', 'bad');
        else if (s.pendrive.length >= 5) toast(s, 'O pendrive está cheio (5 provas). Tirem uma antes.', 'bad');
        else if (!s.pendrive.includes(a.ev)) {
          s.pendrive.push(a.ev);
          toast(s, `💾 Salvo no pendrive: ${evById[a.ev]?.title}`, 'good');
        }
      } else s.pendrive = s.pendrive.filter((e) => e !== a.ev);
      break;
    }
    case 'vote': {
      s.votes[a.q] = s.votes[a.q] ?? {};
      s.votes[a.q][a.id] = a.value;
      break;
    }
    case 'finalize': {
      const v = finalAnswers(s);
      if (!v || s.ending) break;
      const r = computeEnding(s, v);
      s.ending = r.ending;
      s.epilogues = r.epilogues;
      s.phase = 'ending';
      s.endedAt = now;
      s.flags.final_votos = JSON.stringify(v);
      break;
    }
    case 'hint': {
      if (s.difficulty === 'noite') {
        toast(s, 'Sem dicas no modo Noite em claro.', 'hint');
        break;
      }
      const ch = CHAPTERS[s.chapter];
      const obj = ch.objectives.find((o) => !o.done(s));
      if (!obj) {
        toast(s, 'Vocês já cumpriram os objetivos deste capítulo.', 'hint');
        break;
      }
      const lvl = s.hints.level[obj.id] ?? 0;
      if (s.difficulty === 'investigador' && lvl === 0) {
        const usedThisChapter = ch.objectives.reduce((acc, o) => acc + (s.hints.level[o.id] ?? 0), 0);
        if (usedThisChapter >= 4) {
          toast(s, 'As dicas deste capítulo acabaram. Conversem!', 'hint');
          break;
        }
      }
      const next = Math.min(3, lvl + 1);
      if (next !== lvl) s.hints.used++;
      s.hints.level[obj.id] = next;
      toast(s, `💡 Dica ${next}/3 (${a.by}): ${obj.hints[next - 1]}`, 'hint');
      break;
    }
    case 'pause':
      s.paused = a.on;
      break;
    case 'tick': {
      if (!s.started || s.paused) break;
      if (s.phone.wipeLeftMs != null && !s.phone.wiped && s.phase === 'play') {
        s.phone.wipeLeftMs -= a.ms;
        if (s.phone.wipeLeftMs <= 0) {
          s.phone.wipeLeftMs = 0;
          s.phone.wiped = true;
          s.phone.wifi = false;
          toast(s, '☠️ A limpeza remota apagou o celular. Só restou o que está no mural e no pendrive.', 'bad');
        }
      }
      if (s.phone.offUntil && now > s.phone.offUntil) {
        s.phone.offUntil = 0;
        s.phone.battery = 10;
      }
      break;
    }
    case 'toast':
      toast(s, a.text, a.kind);
      break;
    case 'reset':
      return { ...initialState(s.code, s.hostId), players: s.players };
  }
  if (s.started) {
    runTriggers(s);
    checkGate(s);
  }
  return s;
}

export const isTick = (a: Action) => a.t === 'tick';
export { dedById };
