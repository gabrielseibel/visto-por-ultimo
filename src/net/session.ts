import type { Action, GameState } from '../engine/types';
import { initialState, reduce } from '../engine/state';
import type { DataConnection, Peer as PeerT } from 'peerjs';

export type NetKind = 'peer' | 'local' | 'sofa';
type Msg = { t: 'hello'; id: string; name: string } | { t: 'act'; id: string; a: Action } | { t: 'state'; s: GameState } | { t: 'bye'; id: string };

const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
export const newCode = () => Array.from({ length: 4 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join('');

// O id do jogador vive por aba (sessionStorage): duas abas no mesmo navegador são dois jogadores,
// e recarregar a mesma aba mantém o mesmo jogador. O nome fica lembrado no aparelho.
export function getPlayer(): { id: string; name: string } {
  let id = '';
  let name = '';
  try {
    id = sessionStorage.getItem('vpu-id') ?? '';
    name = localStorage.getItem('vpu-name') ?? '';
  } catch {}
  if (!id) {
    id = Math.random().toString(36).slice(2, 10);
    try {
      sessionStorage.setItem('vpu-id', id);
    } catch {}
  }
  return { id, name };
}
export function savePlayerName(name: string) {
  try {
    localStorage.setItem('vpu-name', name);
  } catch {}
}

export function loadSave(): GameState | null {
  try {
    const raw = localStorage.getItem('vpu-save');
    if (!raw) return null;
    const s = JSON.parse(raw) as GameState;
    if (!s || !s.started || s.phase === 'ending') return s?.started ? s : null;
    return s;
  } catch {
    return null;
  }
}
export function clearSave() {
  try {
    localStorage.removeItem('vpu-save');
  } catch {}
}

type Status = 'idle' | 'connecting' | 'online' | 'offline' | 'error';

export class Session {
  state: GameState | null = null;
  status: Status = 'idle';
  error = '';
  isHost = false;
  kind: NetKind = 'peer';
  me = getPlayer();
  private subs = new Set<() => void>();
  private peer: PeerT | null = null;
  private conns = new Map<DataConnection, string>();
  private hostConn: DataConnection | null = null;
  private bc: BroadcastChannel | null = null;
  private tickTimer: number | undefined;
  private saveTimer: number | undefined;
  private bcastTimer: number | undefined;
  private retryTimer: number | undefined;
  private lastTick = Date.now();
  private code = '';
  private closed = false;

  subscribe(fn: () => void) {
    this.subs.add(fn);
    return () => this.subs.delete(fn);
  }
  private emit() {
    for (const f of this.subs) f();
  }

  // ---------- Anfitrião ----------
  async host(kind: NetKind, code: string, resume?: GameState) {
    this.isHost = true;
    this.kind = kind;
    this.code = code;
    this.state = resume ? structuredClone({ ...resume, code }) : initialState(code, this.me.id);
    if (resume) {
      const players = this.state.players;
      const old = Object.values(players).find((p) => p.role === 'central') ?? players[resume.hostId] ?? Object.values(players)[0];
      if (old && old.id !== this.me.id) {
        players[this.me.id] = { ...old, id: this.me.id };
        delete players[old.id];
      }
      this.state.hostId = this.me.id;
      for (const p of Object.values(players)) p.connected = p.id === this.me.id;
    }
    this.apply({ t: 'join', id: this.me.id, name: this.me.name || 'Central' });
    this.startTicking();
    if (kind === 'sofa') {
      this.status = 'online';
      this.emit();
      return;
    }
    if (kind === 'local') {
      this.bc = new BroadcastChannel('vpu-' + code);
      this.bc.onmessage = (e) => this.onHostMsg(e.data as Msg, null);
      this.status = 'online';
      this.emit();
      return;
    }
    await this.openHostPeer(code, 0);
  }

  private async openHostPeer(code: string, attempt: number) {
    this.status = 'connecting';
    this.emit();
    const { Peer } = await import('peerjs');
    const peer = new Peer('vpu-' + code, { debug: 1 });
    this.peer = peer;
    peer.on('open', () => {
      this.status = 'online';
      this.emit();
    });
    peer.on('connection', (conn) => {
      conn.on('data', (d) => this.onHostMsg(d as Msg, conn));
      conn.on('close', () => {
        const id = this.conns.get(conn);
        this.conns.delete(conn);
        if (id && ![...this.conns.values()].includes(id)) this.apply({ t: 'leave', id });
      });
      conn.on('open', () => conn.send({ t: 'state', s: this.state }));
    });
    peer.on('disconnected', () => {
      if (!this.closed) setTimeout(() => peer.reconnect(), 1500);
    });
    peer.on('error', (err: any) => {
      if (err?.type === 'unavailable-id' && attempt < 4) {
        peer.destroy();
        setTimeout(() => this.openHostPeer(code, attempt + 1), 2500);
        return;
      }
      if (err?.type === 'peer-unavailable') return;
      this.status = 'error';
      this.error = err?.type === 'unavailable-id' ? 'Esse código de sala está ocupado. Crie outra sala.' : 'Falha na conexão: ' + (err?.type ?? err);
      this.emit();
    });
  }

  private onHostMsg(m: Msg, conn: DataConnection | null) {
    if (m.t === 'hello') {
      if (conn) this.conns.set(conn, m.id);
      this.apply({ t: 'join', id: m.id, name: m.name });
      if (!conn) this.broadcastNow();
    } else if (m.t === 'act') {
      if (m.a.t === 'reset') return;
      this.apply(m.a);
    } else if (m.t === 'bye') this.apply({ t: 'leave', id: m.id });
  }

  private apply(a: Action) {
    if (!this.state) return;
    this.state = reduce(this.state, a);
    this.emit();
    this.scheduleBroadcast();
    this.scheduleSave();
  }

  private scheduleBroadcast() {
    if (this.kind === 'sofa' || this.bcastTimer) return;
    this.bcastTimer = window.setTimeout(() => {
      this.bcastTimer = undefined;
      this.broadcastNow();
    }, 60);
  }
  private broadcastNow() {
    const msg: Msg = { t: 'state', s: this.state! };
    if (this.bc) this.bc.postMessage(msg);
    for (const c of this.conns.keys()) if (c.open) c.send(msg);
  }
  private scheduleSave() {
    if (this.saveTimer) return;
    this.saveTimer = window.setTimeout(() => {
      this.saveTimer = undefined;
      try {
        localStorage.setItem('vpu-save', JSON.stringify(this.state));
      } catch {}
    }, 500);
  }

  private startTicking() {
    this.lastTick = Date.now();
    this.tickTimer = window.setInterval(() => {
      const now = Date.now();
      const ms = now - this.lastTick;
      this.lastTick = now;
      const s = this.state;
      if (!s || !s.started || s.paused) return;
      const needs = (s.phone.wipeLeftMs != null && !s.phone.wiped && s.phase === 'play') || (s.phone.offUntil && now > s.phone.offUntil);
      if (needs) this.apply({ t: 'tick', ms });
    }, 1000);
  }

  // ---------- Convidado ----------
  async join(kind: NetKind, code: string) {
    this.isHost = false;
    this.kind = kind;
    this.code = code;
    this.status = 'connecting';
    this.emit();
    if (kind === 'local') {
      this.bc = new BroadcastChannel('vpu-' + code);
      this.bc.onmessage = (e) => {
        const m = e.data as Msg;
        if (m.t === 'state') this.onState(m.s);
      };
      this.bc.postMessage({ t: 'hello', id: this.me.id, name: this.me.name });
      window.addEventListener('beforeunload', () => this.bc?.postMessage({ t: 'bye', id: this.me.id }));
      this.retryTimer = window.setInterval(() => {
        if (this.status !== 'online') this.bc?.postMessage({ t: 'hello', id: this.me.id, name: this.me.name });
      }, 1500);
      return;
    }
    const { Peer } = await import('peerjs');
    const peer = new Peer({ debug: 1 });
    this.peer = peer;
    peer.on('open', () => this.connectToHost());
    peer.on('disconnected', () => {
      if (!this.closed) setTimeout(() => peer.reconnect(), 1500);
    });
    peer.on('error', (err: any) => {
      if (err?.type === 'peer-unavailable') {
        this.status = 'offline';
        this.error = 'Sala não encontrada. Confiram o código, ou se o anfitrião está com o jogo aberto.';
        this.emit();
        this.retryLater();
        return;
      }
      this.status = 'error';
      this.error = 'Falha na conexão: ' + (err?.type ?? err);
      this.emit();
      this.retryLater();
    });
  }

  private retryLater() {
    if (this.closed || this.retryTimer) return;
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = undefined;
      if (this.peer && !this.peer.destroyed) {
        if (this.peer.disconnected) this.peer.reconnect();
        else this.connectToHost();
      }
    }, 3000);
  }

  private connectToHost() {
    if (!this.peer || this.closed) return;
    const conn = this.peer.connect('vpu-' + this.code, { reliable: true });
    this.hostConn = conn;
    conn.on('open', () => {
      conn.send({ t: 'hello', id: this.me.id, name: this.me.name });
    });
    conn.on('data', (d) => {
      const m = d as Msg;
      if (m.t === 'state') this.onState(m.s);
    });
    conn.on('close', () => {
      if (this.closed) return;
      this.status = 'offline';
      this.error = 'Conexão com a Central perdida. Tentando de novo…';
      this.emit();
      this.retryLater();
    });
  }

  private onState(s: GameState) {
    this.state = s;
    this.status = 'online';
    this.error = '';
    this.emit();
  }

  dispatch(a: Action) {
    if (this.isHost) this.apply(a);
    else if (this.bc) this.bc.postMessage({ t: 'act', id: this.me.id, a });
    else if (this.hostConn?.open) this.hostConn.send({ t: 'act', id: this.me.id, a });
  }

  close() {
    this.closed = true;
    clearInterval(this.tickTimer);
    clearInterval(this.retryTimer);
    this.bc?.close();
    this.peer?.destroy();
  }
}

export const session = new Session();
