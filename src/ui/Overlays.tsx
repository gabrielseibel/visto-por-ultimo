import { useEffect, useRef, useState } from 'preact/hooks';
import type { GameState } from '../engine/types';
import { CHAPTERS, ROLE_INFO } from '../case/chapters';
import { ENDINGS, EPILOGUES } from '../case/endings';
import { dedById, KEY_EVIDENCE } from '../case/evidence';
import { session, clearSave } from '../net/session';
import { dispatch, fmtTime, Img, Modal, myRoles } from './common';
import { playBad, playGood, playNotif, setSound, setVoice, soundOn, voiceOn } from './audio';
import { whoHas } from '../engine/state';

export function Toasts({ s }: { s: GameState }) {
  const [now, setNow] = useState(Date.now());
  const seen = useRef(new Set<string>());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    for (const t of s.toasts) {
      if (seen.current.has(t.id)) continue;
      seen.current.add(t.id);
      if (Date.now() - t.at > 4000) continue;
      if (t.kind === 'good') playGood();
      else if (t.kind === 'bad') playBad();
      else if (t.kind === 'hint') playNotif();
    }
  }, [s.toasts.length, s.toasts.at(-1)?.id]);
  const live = s.toasts.filter((t) => now - t.at < (t.kind === 'hint' ? 14000 : 6500)).slice(-4);
  return (
    <div class="toasts" aria-live="polite">
      {live.map((t) => (
        <div key={t.id} class={'toast ' + (t.kind ?? 'info')}>
          {t.text}
        </div>
      ))}
    </div>
  );
}

export function Objectives({ s, onClose }: { s: GameState; onClose: () => void }) {
  const ch = CHAPTERS[s.chapter];
  return (
    <Modal title={ch.title} onClose={onClose}>
      <p class="q-big">{ch.question}</p>
      <ul class="objs">
        {ch.objectives.map((o) => (
          <li key={o.id} class={o.done(s) ? 'done' : ''}>
            {o.done(s) ? '✓' : '○'} {o.text}
            {(s.hints.level[o.id] ?? 0) > 0 && !o.done(s) && <div class="obj-hint">💡 {o.hints[(s.hints.level[o.id] ?? 1) - 1]}</div>}
          </li>
        ))}
      </ul>
      <div class="row2">
        <button
          class="btn"
          onClick={() => {
            dispatch({ t: 'hint', by: session.state?.players[session.me.id]?.name ?? 'Alguém' });
          }}
        >
          💡 Pedir dica
        </button>
        <small class="muted">
          Dicas usadas: {s.hints.used}
          {s.difficulty === 'investigador' ? ' · até 4 por capítulo' : s.difficulty === 'noite' ? ' · sem dicas neste modo' : ''}
        </small>
      </div>
    </Modal>
  );
}

export function Menu({ s, onClose }: { s: GameState; onClose: () => void }) {
  const [snd, setSnd] = useState(soundOn);
  const [vc, setVc] = useState(voiceOn);
  const me = session.me.id;
  const taken = (r: string) => Object.values(s.players).find((p) => p.role === r && p.id !== me && p.connected);
  return (
    <Modal title="Menu" onClose={onClose}>
      <div class="menu-list">
        <label class="check">
          <input
            type="checkbox"
            checked={snd}
            onChange={() => {
              setSound(!snd);
              setSnd(!snd);
            }}
          />{' '}
          Sons e vibração
        </label>
        <label class="check">
          <input
            type="checkbox"
            checked={vc}
            onChange={() => {
              setVoice(!vc);
              setVc(!vc);
            }}
          />{' '}
          Ler áudios e ligações em voz alta (voz do aparelho)
        </label>
        <button
          class="btn ghost"
          onClick={() => {
            const el = document.documentElement;
            if (!document.fullscreenElement) el.requestFullscreen?.().catch(() => {});
            else document.exitFullscreen?.();
          }}
        >
          ⛶ Tela cheia
        </button>
        {s.mode === 'multi' && (
          <div class="swap">
            <b>Trocar de papel</b>
            <div class="role-mini">
              {(['celular', 'central', 'analista', 'contato'] as const).map((r) => (
                <button
                  key={r}
                  class={'chip' + (s.players[me]?.role === r ? ' on' : '')}
                  disabled={!!taken(r) || (r === 'central' ? !session.isHost : false) || (s.players[me]?.role === 'central' && r !== 'central')}
                  onClick={() => dispatch({ t: 'role', id: me, role: r })}
                >
                  {ROLE_INFO[r].icon} {ROLE_INFO[r].name}
                  {taken(r) ? ` · ${taken(r)!.name}` : ''}
                </button>
              ))}
            </div>
            <small class="muted">A Central fica sempre no aparelho anfitrião.</small>
          </div>
        )}
        <div class="who">
          {Object.values(s.players).map((p) => (
            <div key={p.id} class={'who-row' + (p.connected ? '' : ' off')}>
              {p.connected ? '🟢' : '⚪'} {p.name} · {s.mode === 'sofa' ? 'todos os papéis' : p.role ? ROLE_INFO[p.role].name : 'sem papel'}
            </div>
          ))}
        </div>
        {session.isHost && (
          <button
            class="btn ghost danger"
            onClick={() => {
              if (confirm('Encerrar a partida e apagar o save?')) {
                clearSave();
                location.href = location.pathname;
              }
            }}
          >
            Encerrar partida
          </button>
        )}
        <button class="btn ghost" onClick={() => (location.href = location.pathname)}>
          Sair para o início
        </button>
      </div>
    </Modal>
  );
}

export function ChapterCard({ s }: { s: GameState }) {
  const ch = CHAPTERS[s.chapter];
  const me = session.me.id;
  if (s.phase === 'intro')
    return (
      <div class="chapter-card">
        <div class="cc-inner">
          <div class="cc-kicker">{s.chapter === 0 ? 'Visto por Último' : `Capítulo ${s.chapter} de 5`}</div>
          <h1>{ch.title.split('·')[1]?.trim() ?? ch.title}</h1>
          <p class="cc-q">{ch.question}</p>
          {ch.intro.map((p, i) => (
            <p key={i} class="cc-p">
              {p}
            </p>
          ))}
          <button class="btn red big" onClick={() => dispatch({ t: 'advance' })}>
            {s.chapter === 0 ? 'Ligar o celular' : 'Começar'}
          </button>
        </div>
      </div>
    );
  if (s.phase === 'theory' && ch.theory) {
    const mine = s.theories[String(s.chapter)]?.[me];
    const answered = Object.values(s.players).filter((p) => p.connected && s.theories[String(s.chapter)]?.[p.id]);
    return (
      <div class="chapter-card">
        <div class="cc-inner">
          <div class="cc-kicker">Teoria secreta</div>
          <h2>{ch.theory.q}</h2>
          <p class="muted">Cada um responde no próprio aparelho, sem mostrar. A resposta aparece no fim do capítulo.</p>
          {!mine ? (
            <div class="opts">
              {ch.theory.options.map((o) => (
                <button key={o} class="opt" onClick={() => dispatch({ t: 'theory', id: me, answer: o })}>
                  {o}
                </button>
              ))}
            </div>
          ) : (
            <p class="cc-p">✓ Sua teoria está guardada.</p>
          )}
          <small class="muted">
            {answered.length}/{Object.values(s.players).filter((p) => p.connected).length} responderam
          </small>
          {session.isHost && (
            <button class="link" onClick={() => dispatch({ t: 'advance' })}>
              pular teorias ›
            </button>
          )}
        </div>
      </div>
    );
  }
  if (s.phase === 'closing') {
    const th = ch.theory;
    const res = s.theories[String(s.chapter)] ?? {};
    return (
      <div class="chapter-card closing">
        <div class="cc-inner">
          <div class="cc-kicker">Fim do {s.chapter === 0 ? 'prólogo' : `capítulo ${s.chapter}`}</div>
          {ch.closing.map((p, i) => (
            <p key={i} class={'cc-p' + (i === 0 ? ' lead' : '')}>
              {p}
            </p>
          ))}
          {th && Object.keys(res).length > 0 && (
            <div class="theories">
              <b>Teorias: “{th.q}”</b>
              {Object.entries(res).map(([pid, a]) => (
                <div key={pid} class={a === th.correct ? 'right' : 'wrong'}>
                  {a === th.correct ? '✓' : '✗'} {s.players[pid]?.name}: {a}
                </div>
              ))}
            </div>
          )}
          {s.mode === 'multi' && s.chapter < 5 && <p class="muted small">Querem trocar de papel? Usem o Menu (☰) antes de seguir.</p>}
          <button class="btn red big" onClick={() => dispatch({ t: 'advance' })}>
            Próximo capítulo
          </button>
        </div>
      </div>
    );
  }
  return null;
}

export function EndingScreen({ s }: { s: GameState }) {
  const e = ENDINGS[s.ending!];
  const keys = s.pendrive.filter((x) => KEY_EVIDENCE.includes(x)).length;
  const mins = Math.round((s.endedAt - s.startedAt) / 60000);
  const pins = Object.entries(s.stats.pinsBy).sort((a, b) => b[1] - a[1]);
  const fails = Object.entries(s.stats.failedBy).sort((a, b) => b[1] - a[1]);
  const theoryScore: Record<string, number> = {};
  for (const ch of CHAPTERS) {
    if (!ch.theory) continue;
    for (const [pid, a] of Object.entries(s.theories[String(ch.n)] ?? {})) {
      const n = s.players[pid]?.name ?? '?';
      theoryScore[n] = (theoryScore[n] ?? 0) + (a === ch.theory.correct ? 1 : 0);
    }
  }
  const sync = Object.values(s.stats.dedBy).filter((names) => names.length > 1).length;
  const rank = e.id === 'manchete' && s.hints.used === 0 && keys === 5 ? 'Furo de Reportagem' : e.id === 'manchete' ? 'Editor' : e.id === 'volta' ? 'Repórter' : 'Foca';
  return (
    <div class={'ending tone-' + e.tone}>
      <div class="end-inner">
        <div class="cc-kicker">Final · {rank}</div>
        <h1>{e.title}</h1>
        <p class="end-tag">{e.tag}</p>
        {e.text.map((p, i) => (
          <p key={i} class="cc-p">
            {p}
          </p>
        ))}
        <div class="end-msg">
          <small>{e.lastMessage.from}</small>
          <div class="bubble them">{e.lastMessage.text}</div>
        </div>
        {s.epilogues.map((ep) => (
          <div key={ep} class="epi">
            <b>{EPILOGUES[ep].title}</b>
            <p>{EPILOGUES[ep].text}</p>
          </div>
        ))}
        <div class="stats">
          <div>
            <b>{mins} min</b>
            <small>de investigação</small>
          </div>
          <div>
            <b>{s.deductions.length}</b>
            <small>deduções</small>
          </div>
          <div>
            <b>{keys}/5</b>
            <small>provas-chave salvas</small>
          </div>
          <div>
            <b>{s.hints.used}</b>
            <small>dicas</small>
          </div>
        </div>
        {s.mode === 'multi' && (
          <div class="awards">
            {pins[0] && <div>📌 Quem achou mais pistas: <b>{pins[0][0]}</b> ({pins[0][1]})</div>}
            {fails[0] && <div>🧵 Teoria mais furada: <b>{fails[0][0]}</b> ({fails[0][1]} ligações que não bateram)</div>}
            {Object.keys(theoryScore).length > 0 && (
              <div>
                🔮 Teorias certas: {Object.entries(theoryScore).map(([n, v]) => `${n} ${v}`).join(' · ')}
              </div>
            )}
            <div>🤝 Sincronia: {sync} deduções feitas com pistas de pessoas diferentes</div>
          </div>
        )}
        <details class="truth">
          <summary>O que aconteceu de verdade</summary>
          <p>
            Lena investigava o desvio de R$ 4,3 milhões do Instituto Renascer para o TCC, com planilhas passadas pela contadora Patrícia Lunardi. Na Festa do Rio,
            fotografou Rogério Vanz entregando um envelope ao motorista Sandro, na frente do dono da construtora. Sandro a viu. Ela sacou dinheiro, pediu à Júlia que
            mentisse e fugiu a pé pela trilha do rio. Na Ponte Velha, jogou o celular em direção à água, mas ele caiu na margem. Rogério, que tinha a senha da Nuvem
            dela desde o golpe de fevereiro, mandou Sandro buscar o aparelho. Sandro vendeu no brique. A Lena caminhou mais 6 km até o sítio da avó, na Linha
            Tigre, onde o vizinho Alcides a escondeu.
          </p>
        </details>
        <div class="row2 center">
          {session.isHost && (
            <button
              class="btn red"
              onClick={() => {
                clearSave();
                dispatch({ t: 'reset' });
              }}
            >
              Jogar de novo
            </button>
          )}
          <button class="btn ghost" onClick={() => (location.href = location.pathname)}>
            Início
          </button>
        </div>
      </div>
    </div>
  );
}

export function PauseOverlay() {
  return (
    <div class="pause-ov">
      <div>
        <h2>⏸ Pausado</h2>
        <button class="btn red" onClick={() => dispatch({ t: 'pause', on: false })}>
          Continuar
        </button>
      </div>
    </div>
  );
}

export function GameBar({ s, compact, onMural }: { s: GameState; compact?: boolean; onMural?: () => void }) {
  const [obj, setObj] = useState(false);
  const [menu, setMenu] = useState(false);
  const ch = CHAPTERS[s.chapter];
  const done = ch.objectives.filter((o) => o.done(s)).length;
  const roles = myRoles(s);
  return (
    <div class={'gamebar' + (compact ? ' compact' : '')}>
      <button class="gb-title" onClick={() => setObj(true)}>
        <span class="gb-ch">{s.chapter === 0 ? 'Prólogo' : `Cap. ${s.chapter}`}</span>
        <span class="gb-q">{ch.question}</span>
        <span class="gb-obj">
          {done}/{ch.objectives.length} ▾
        </span>
      </button>
      <div class="gb-right">
        {s.phone.wipeLeftMs != null && !s.phone.wiped && <span class={'gb-wipe' + (s.phone.wipeLeftMs < 120000 ? ' urgent' : '')}>☁️ {fmtTime(s.phone.wipeLeftMs)}</span>}
        {s.chapter >= 1 && s.difficulty !== 'tranquilo' && <span class="gb-rastro" title="Rastro: cada conexão de Wi-Fi avisa quem está olhando">👣 {s.phone.rastro}</span>}
        {onMural && (
          <button class="gb-btn" onClick={onMural}>
            📌 {s.mural.length}
          </button>
        )}
        <button class="gb-btn" onClick={() => dispatch({ t: 'hint', by: session.state?.players[session.me.id]?.name ?? 'Alguém' })} title="Pedir dica">
          💡
        </button>
        <button class="gb-btn" onClick={() => dispatch({ t: 'pause', on: true })} title="Pausar">
          ⏸
        </button>
        <button class="gb-btn" onClick={() => setMenu(true)} title="Menu">
          ☰
        </button>
      </div>
      {!compact && (
        <div class="gb-roles">
          {roles.map((r) => (
            <span key={r} class="role-tag">
              {ROLE_INFO[r].icon} {ROLE_INFO[r].name}
            </span>
          ))}
          {s.call && !roles.includes('celular') && <span class="role-tag call">📞 O celular está tocando ({whoHas(s, 'celular').join(', ')})</span>}
        </div>
      )}
      {obj && <Objectives s={s} onClose={() => setObj(false)} />}
      {menu && <Menu s={s} onClose={() => setMenu(false)} />}
    </div>
  );
}

export { Img, dedById };
