export type Role = 'celular' | 'central' | 'analista' | 'contato';
export type Difficulty = 'tranquilo' | 'investigador' | 'noite';

export interface Player {
  id: string;
  name: string;
  role: Role | null;
  connected: boolean;
}

export interface PinnedCard {
  id: string; // evidence id
  by: string; // player name
  at: number;
}

export interface Notif {
  id: string;
  app: string;
  title: string;
  body: string;
  at: number;
  seen?: boolean;
}

export interface Toast {
  id: string;
  text: string;
  at: number;
  kind?: 'info' | 'good' | 'bad' | 'hint';
}

export interface CallState {
  id: string;
  status: 'ringing' | 'active' | 'ended';
  line: number;
  choice?: string;
}

export interface ChatLine {
  from: 'me' | 'them' | 'sys';
  text: string;
  time?: string;
}

export interface GameState {
  v: number;
  code: string;
  mode: 'multi' | 'sofa';
  difficulty: Difficulty;
  started: boolean;
  startedAt: number;
  hostId: string;
  players: Record<string, Player>;
  chapter: number; // 0..5
  phase: 'intro' | 'theory' | 'play' | 'closing' | 'final' | 'ending';
  flags: Record<string, boolean | number | string>;
  mural: PinnedCard[];
  deductions: string[];
  fired: string[]; // trigger ids
  notifs: Notif[];
  toasts: Toast[];
  call: CallState | null;
  phone: {
    unlocked: boolean;
    battery: number;
    wifi: boolean;
    rastro: number;
    pinTries: number;
    offUntil: number;
    wipeLeftMs: number | null;
    wiped: boolean;
  };
  dyn: Record<string, ChatLine[]>; // dynamic chats (phone + desk)
  asked: string[]; // question ids asked (contato / duas lenas)
  pendrive: string[];
  votes: Record<string, Record<string, string>>; // question -> playerId -> value
  theories: Record<string, Record<string, string>>; // chapter -> playerId -> answer
  hints: { used: number; level: Record<string, number> };
  stats: {
    pinsBy: Record<string, number>;
    failedBy: Record<string, number>;
    dedBy: Record<string, string[]>; // deduction -> names who contributed cards
    chapterTimes: number[];
  };
  paused: boolean;
  ending: string | null;
  epilogues: string[];
  endedAt: number;
}

export type Action =
  | { t: 'join'; id: string; name: string }
  | { t: 'leave'; id: string }
  | { t: 'role'; id: string; role: Role | null }
  | { t: 'start'; difficulty: Difficulty; mode: 'multi' | 'sofa' }
  | { t: 'advance' } // intro -> theory -> play, closing -> next chapter
  | { t: 'theory'; id: string; answer: string }
  | { t: 'flag'; key: string; value?: boolean | number | string }
  | { t: 'flags'; keys: string[] }
  | { t: 'pin'; ev: string; by: string }
  | { t: 'unpin'; ev: string }
  | { t: 'link'; evs: string[]; by: string }
  | { t: 'unlock'; pin: string }
  | { t: 'openApp'; app: string }
  | { t: 'wifi'; on: boolean }
  | { t: 'seenNotifs' }
  | { t: 'call'; act: 'answer' | 'decline' | 'next' | 'choose' | 'close' | 'start'; choice?: string }
  | { t: 'ask'; q: string }
  | { t: 'decide'; who: 'real' | 'fake' }
  | { t: 'tellFake' }
  | { t: 'pendrive'; ev: string; add: boolean }
  | { t: 'vote'; id: string; q: string; value: string }
  | { t: 'finalize' }
  | { t: 'hint'; by: string }
  | { t: 'pause'; on: boolean }
  | { t: 'tick'; ms: number }
  | { t: 'toast'; text: string; kind?: Toast['kind'] }
  | { t: 'reset' };
